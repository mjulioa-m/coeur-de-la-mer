-- Script SQL para crear una función RPC que obtenga los nombres de usuarios desde auth.users
-- Ejecuta este script en el SQL Editor de Supabase Dashboard
--
-- Esta función permite obtener los nombres de usuarios desde auth.users.user_metadata
-- cuando no están disponibles en user_profiles

BEGIN;

-- Función para obtener nombres de usuarios desde auth.users
CREATE OR REPLACE FUNCTION get_user_names(user_ids UUID[])
RETURNS TABLE (
  user_id UUID,
  user_name TEXT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    au.id::UUID as user_id,
    COALESCE(
      -- Primero intentar obtener desde user_profiles
      (SELECT up.name FROM user_profiles up WHERE up.id = au.id LIMIT 1),
      -- Si no hay en user_profiles, obtener desde user_metadata
      au.raw_user_meta_data->>'name',
      -- Si tampoco hay en user_metadata, usar el email sin el dominio
      SPLIT_PART(au.email, '@', 1),
      -- Fallback final
      'Usuario'
    ) as user_name
  FROM auth.users au
  WHERE au.id = ANY(user_ids);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Comentario sobre la función
COMMENT ON FUNCTION get_user_names(UUID[]) IS 
'Retorna los nombres de usuarios desde user_profiles, user_metadata o email como fallback';

COMMIT;

-- Para probar la función:
-- SELECT * FROM get_user_names(ARRAY['user-uuid-1'::UUID, 'user-uuid-2'::UUID]);

