-- Script para corregir los permisos de la tabla user_discounts
-- Ejecuta este script si la función grant_login_discount no está funcionando
-- DESPUÉS de ejecutar create-user-discounts-table.sql

BEGIN;

-- Eliminar políticas existentes que puedan causar conflicto
DROP POLICY IF EXISTS "Users can insert their own discounts" ON user_discounts;
DROP POLICY IF EXISTS "Functions can insert discounts" ON user_discounts;
DROP POLICY IF EXISTS "Allow discount inserts" ON user_discounts;

-- Crear política que permita inserts cuando el usuario coincide con user_id
CREATE POLICY "Users can insert their own discounts"
  ON user_discounts
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Asegurarse de que los usuarios autenticados tienen permisos
GRANT SELECT, INSERT, UPDATE ON user_discounts TO authenticated;

-- Asegurarse de que todos pueden ejecutar las funciones (las funciones validan internamente)
GRANT EXECUTE ON FUNCTION grant_login_discount(UUID) TO authenticated, anon;
GRANT EXECUTE ON FUNCTION get_user_active_discount(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION mark_discount_as_used(UUID, UUID) TO authenticated;

COMMIT;

