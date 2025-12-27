-- Script SQL para agregar soporte para descuentos por volumen de compras
-- Ejecuta este script en el SQL Editor de Supabase Dashboard
-- Este script agrega una columna para trackear el múltiplo alcanzado y crea funciones necesarias

BEGIN;

-- Agregar columna metadata para almacenar información adicional del descuento
-- (como el múltiplo de 500k alcanzado para descuentos de volumen)
ALTER TABLE user_discounts 
ADD COLUMN IF NOT EXISTS metadata JSONB DEFAULT NULL;

-- Crear índice para búsquedas rápidas por metadata
CREATE INDEX IF NOT EXISTS idx_user_discounts_metadata 
ON user_discounts USING GIN (metadata) 
WHERE metadata IS NOT NULL;

-- Función para calcular el total de compras entregadas de un usuario
CREATE OR REPLACE FUNCTION get_user_delivered_total(user_uuid UUID)
RETURNS DECIMAL(10,2) AS $$
DECLARE
  total_amount DECIMAL(10,2);
BEGIN
  SELECT COALESCE(SUM(o.total + o.shipping), 0) INTO total_amount
  FROM orders o
  WHERE o.user_id = user_uuid
    AND o.status = 'entregado';
  
  RETURN total_amount;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Función para obtener el próximo múltiplo de 500k que el usuario debe alcanzar
CREATE OR REPLACE FUNCTION get_next_volume_milestone(user_uuid UUID)
RETURNS DECIMAL(10,2) AS $$
DECLARE
  current_total DECIMAL(10,2);
  next_milestone DECIMAL(10,2);
  highest_milestone_granted DECIMAL(10,2);
BEGIN
  -- Obtener el total actual de compras entregadas
  SELECT get_user_delivered_total(user_uuid) INTO current_total;
  
  -- Obtener el múltiplo más alto ya otorgado (incluso si fue usado)
  -- Esto nos permite trackear qué múltiplos ya se otorgaron
  SELECT COALESCE(MAX((metadata->>'milestone_amount')::DECIMAL), 0) INTO highest_milestone_granted
  FROM user_discounts
  WHERE user_id = user_uuid
    AND discount_type = 'volume_bonus';
  
  -- Calcular el próximo múltiplo de 500k
  -- Si nunca ha recibido un descuento, el primero es 500k
  -- Si ya recibió uno, el siguiente es el siguiente múltiplo
  IF highest_milestone_granted = 0 THEN
    next_milestone := 500000;
  ELSE
    next_milestone := highest_milestone_granted + 500000;
  END IF;
  
  RETURN next_milestone;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Función para otorgar descuento por volumen (10% cuando alcanza múltiplos de 500k)
CREATE OR REPLACE FUNCTION grant_volume_discount(user_uuid UUID)
RETURNS UUID AS $$
DECLARE
  discount_id UUID;
  existing_discount_id UUID;
  current_total DECIMAL(10,2);
  next_milestone DECIMAL(10,2);
  milestone_text TEXT;
BEGIN
  -- Verificar si el usuario ya tiene un descuento activo (de cualquier tipo)
  -- Si tiene uno de 10% (volume), no otorgar otro
  SELECT id INTO existing_discount_id
  FROM user_discounts
  WHERE user_id = user_uuid
    AND is_active = true
    AND (expires_at IS NULL OR expires_at > NOW())
    AND used_at IS NULL
    AND discount_percentage = 10.00  -- Solo verificar descuentos de 10%
  LIMIT 1;

  -- Si ya tiene un descuento activo del 10%, no otorgar otro
  IF existing_discount_id IS NOT NULL THEN
    RETURN NULL;
  END IF;

  -- Obtener el total actual de compras entregadas
  SELECT get_user_delivered_total(user_uuid) INTO current_total;
  
  -- Obtener el próximo múltiplo que debe alcanzar
  SELECT get_next_volume_milestone(user_uuid) INTO next_milestone;
  
  -- Verificar si ha alcanzado el próximo múltiplo
  IF current_total < next_milestone THEN
    RETURN NULL; -- No ha alcanzado el múltiplo todavía
  END IF;

  -- Verificar si ya se otorgó un descuento para este múltiplo específico (incluso si fue usado)
  milestone_text := next_milestone::TEXT;
  SELECT id INTO discount_id
  FROM user_discounts
  WHERE user_id = user_uuid
    AND discount_type = 'volume_bonus'
    AND metadata->>'milestone_amount' = milestone_text
  LIMIT 1;

  -- Si ya se otorgó para este múltiplo, no otorgar otro
  IF discount_id IS NOT NULL THEN
    RETURN NULL;
  END IF;

  -- Crear el descuento del 10% para este múltiplo
  INSERT INTO user_discounts (
    user_id,
    discount_type,
    discount_percentage,
    is_active,
    expires_at,
    metadata
  ) VALUES (
    user_uuid,
    'volume_bonus',
    10.00,
    true,
    NOW() + INTERVAL '30 days',
    jsonb_build_object('milestone_amount', next_milestone::TEXT)
  )
  RETURNING id INTO discount_id;

  RETURN discount_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Modificar get_user_active_discount para priorizar descuento de mayor porcentaje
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
  ORDER BY ud.discount_percentage DESC, ud.created_at DESC  -- Priorizar mayor porcentaje
  LIMIT 1;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger para otorgar descuento de volumen cuando un pedido se marca como entregado
CREATE OR REPLACE FUNCTION check_and_grant_volume_discount()
RETURNS TRIGGER AS $$
BEGIN
  -- Solo ejecutar si el status cambió a 'entregado'
  IF NEW.status = 'entregado' AND (OLD.status IS NULL OR OLD.status != 'entregado') THEN
    -- Solo si el pedido tiene un usuario
    IF NEW.user_id IS NOT NULL THEN
      -- Intentar otorgar descuento de volumen (puede no otorgarlo si no alcanzó el múltiplo)
      PERFORM grant_volume_discount(NEW.user_id);
    END IF;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Eliminar trigger existente si existe
DROP TRIGGER IF EXISTS trigger_check_volume_discount_on_order_update ON orders;

-- Crear trigger que se ejecuta cuando se actualiza un pedido
CREATE TRIGGER trigger_check_volume_discount_on_order_update
  AFTER UPDATE OF status ON orders
  FOR EACH ROW
  EXECUTE FUNCTION check_and_grant_volume_discount();

COMMIT;

-- Para probar las funciones:
-- SELECT get_user_delivered_total('user-uuid-aqui');
-- SELECT get_next_volume_milestone('user-uuid-aqui');
-- SELECT grant_volume_discount('user-uuid-aqui');
-- SELECT * FROM get_user_active_discount('user-uuid-aqui');

