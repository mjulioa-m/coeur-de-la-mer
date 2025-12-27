-- Script SQL para crear la tabla de descuentos especiales de usuarios
-- Ejecuta este script en el SQL Editor de Supabase Dashboard
--
-- Esta tabla guarda los descuentos especiales que se otorgan a usuarios
-- Por ejemplo, el 10% de descuento adicional por iniciar sesión

BEGIN;

-- Crear tabla de descuentos de usuarios
CREATE TABLE IF NOT EXISTS user_discounts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  discount_type VARCHAR(50) NOT NULL, -- 'login_bonus', 'first_purchase', etc.
  discount_percentage DECIMAL(5,2) NOT NULL, -- 10.00 para 10%
  is_active BOOLEAN DEFAULT true,
  used_at TIMESTAMP WITH TIME ZONE,
  expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear índice único parcial: un usuario solo puede tener un descuento activo del mismo tipo
CREATE UNIQUE INDEX IF NOT EXISTS idx_user_discounts_unique_active 
ON user_discounts(user_id, discount_type) 
WHERE is_active = true;

-- Crear índices para búsquedas rápidas
CREATE INDEX IF NOT EXISTS idx_user_discounts_user_id ON user_discounts(user_id);
CREATE INDEX IF NOT EXISTS idx_user_discounts_active ON user_discounts(user_id, is_active) WHERE is_active = true;

-- Habilitar RLS (Row Level Security)
ALTER TABLE user_discounts ENABLE ROW LEVEL SECURITY;

-- Eliminar políticas existentes si existen (para evitar errores al re-ejecutar)
DROP POLICY IF EXISTS "Users can view their own discounts" ON user_discounts;
DROP POLICY IF EXISTS "Users can insert their own discounts" ON user_discounts;
DROP POLICY IF EXISTS "Users can update their own discounts" ON user_discounts;
DROP POLICY IF EXISTS "Functions can insert discounts" ON user_discounts;
DROP POLICY IF EXISTS "Allow discount inserts" ON user_discounts;

-- Política: Los usuarios solo pueden ver sus propios descuentos
CREATE POLICY "Users can view their own discounts"
  ON user_discounts
  FOR SELECT
  USING (auth.uid() = user_id);

-- Política: Los usuarios pueden insertar sus propios descuentos (cuando se les otorga)
CREATE POLICY "Users can insert their own discounts"
  ON user_discounts
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Política: Los usuarios pueden actualizar sus propios descuentos (marcar como usado)
CREATE POLICY "Users can update their own discounts"
  ON user_discounts
  FOR UPDATE
  USING (auth.uid() = user_id);

-- Función para otorgar descuento de bienvenida (10% por registrarse)
CREATE OR REPLACE FUNCTION grant_login_discount(user_uuid UUID)
RETURNS UUID AS $$
DECLARE
  discount_id UUID;
  existing_discount_id UUID;
BEGIN
  -- Verificar si el usuario ya tiene un descuento activo (de cualquier tipo)
  SELECT id INTO existing_discount_id
  FROM user_discounts
  WHERE user_id = user_uuid
    AND is_active = true
    AND (expires_at IS NULL OR expires_at > NOW())
    AND used_at IS NULL
  LIMIT 1;

  -- Si ya tiene un descuento activo, no otorgar otro (los descuentos no son acumulables)
  IF existing_discount_id IS NOT NULL THEN
    RETURN NULL;
  END IF;

  -- Verificar si el usuario ya tiene este descuento específico activo
  SELECT id INTO discount_id
  FROM user_discounts
  WHERE user_id = user_uuid
    AND discount_type = 'login_bonus'
    AND is_active = true
    AND (expires_at IS NULL OR expires_at > NOW())
    AND used_at IS NULL
  LIMIT 1;

  -- Si no existe, crear uno nuevo
  IF discount_id IS NULL THEN
    -- Usar SECURITY DEFINER permite que la función ejecute con permisos de administrador
    -- pero RLS aún aplica, así que necesitamos asegurarnos de que la política lo permita
    INSERT INTO user_discounts (
      user_id,
      discount_type,
      discount_percentage,
      is_active,
      expires_at
    ) VALUES (
      user_uuid,
      'login_bonus',
      10.00,
      true,
      NOW() + INTERVAL '30 days' -- El descuento expira en 30 días
    )
    RETURNING id INTO discount_id;
  END IF;

  RETURN discount_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Eliminar la función existente si tiene una firma diferente
DROP FUNCTION IF EXISTS get_user_active_discount(UUID);

-- Función para obtener el descuento activo de un usuario (incluye ID)
-- Prioriza descuentos de mayor porcentaje (volume 10% > review 5% > login 10%)
CREATE OR REPLACE FUNCTION get_user_active_discount(user_uuid UUID)
RETURNS TABLE (
  id UUID,
  discount_percentage DECIMAL(5,2),
  discount_type VARCHAR(50),
  expires_at TIMESTAMP WITH TIME ZONE
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    ud.id,
    ud.discount_percentage,
    ud.discount_type,
    ud.expires_at
  FROM user_discounts ud
  WHERE ud.user_id = user_uuid
    AND ud.is_active = true
    AND (ud.expires_at IS NULL OR ud.expires_at > NOW())
    AND ud.used_at IS NULL
  ORDER BY ud.discount_percentage DESC, ud.created_at DESC
  LIMIT 1;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Función para otorgar descuento por reseñar un producto (5%)
CREATE OR REPLACE FUNCTION grant_review_discount(user_uuid UUID)
RETURNS UUID AS $$
DECLARE
  discount_id UUID;
  existing_discount_id UUID;
BEGIN
  -- Verificar si el usuario ya tiene un descuento activo (de cualquier tipo)
  SELECT id INTO existing_discount_id
  FROM user_discounts
  WHERE user_id = user_uuid
    AND is_active = true
    AND (expires_at IS NULL OR expires_at > NOW())
    AND used_at IS NULL
  LIMIT 1;

  -- Si ya tiene un descuento activo, no otorgar otro (los descuentos no son acumulables)
  IF existing_discount_id IS NOT NULL THEN
    RETURN NULL;
  END IF;

  -- Verificar si el usuario ya tiene este descuento específico activo
  SELECT id INTO discount_id
  FROM user_discounts
  WHERE user_id = user_uuid
    AND discount_type = 'review_bonus'
    AND is_active = true
    AND (expires_at IS NULL OR expires_at > NOW())
    AND used_at IS NULL
  LIMIT 1;

  -- Si no existe, crear uno nuevo
  IF discount_id IS NULL THEN
    INSERT INTO user_discounts (
      user_id,
      discount_type,
      discount_percentage,
      is_active,
      expires_at
    ) VALUES (
      user_uuid,
      'review_bonus',
      5.00,
      true,
      NOW() + INTERVAL '30 days' -- El descuento expira en 30 días
    )
    RETURNING id INTO discount_id;
  END IF;

  RETURN discount_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Función para marcar un descuento como usado
CREATE OR REPLACE FUNCTION mark_discount_as_used(discount_uuid UUID, user_uuid UUID)
RETURNS BOOLEAN AS $$
BEGIN
  UPDATE user_discounts
  SET 
    is_active = false,
    used_at = NOW(),
    updated_at = NOW()
  WHERE id = discount_uuid
    AND user_id = user_uuid
    AND is_active = true
    AND used_at IS NULL;

  RETURN FOUND;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

COMMIT;

-- Para probar las funciones (ejecutar después de crear un usuario):
-- SELECT grant_login_discount('user-uuid-aqui');
-- SELECT * FROM get_user_active_discount('user-uuid-aqui');

