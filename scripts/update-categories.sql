-- Script SQL para actualizar categorías en Supabase
-- Ejecuta este script en el SQL Editor de Supabase Dashboard
--
-- Este script:
-- 1. Elimina las categorías que no se usan: Ojos, Labios, Cabello
-- 2. Crea las nuevas categorías que se están usando: Skincare
-- 3. Mantiene las categorías existentes: Rostro, Accesorios

BEGIN;

-- Verificar y eliminar categorías que no se usan
-- (Solo elimina si no hay productos asociados)
DELETE FROM categories 
WHERE name IN ('Ojos', 'Labios', 'Cabello')
AND NOT EXISTS (
  SELECT 1 FROM products WHERE products.category = categories.name
);

-- Insertar la nueva categoría 'Skincare' si no existe
-- La tabla requiere 'name' y 'slug' (NOT NULL)
INSERT INTO categories (name, slug, created_at, updated_at)
SELECT 'Skincare', 'skincare', NOW(), NOW()
WHERE NOT EXISTS (
  SELECT 1 FROM categories WHERE name = 'Skincare'
);

-- Verificar que 'Rostro' existe, si no, crearla
INSERT INTO categories (name, slug, created_at, updated_at)
SELECT 'Rostro', 'rostro', NOW(), NOW()
WHERE NOT EXISTS (
  SELECT 1 FROM categories WHERE name = 'Rostro'
);

-- Verificar que 'Accesorios' existe, si no, crearla
INSERT INTO categories (name, slug, created_at, updated_at)
SELECT 'Accesorios', 'accesorios', NOW(), NOW()
WHERE NOT EXISTS (
  SELECT 1 FROM categories WHERE name = 'Accesorios'
);

COMMIT;

-- Para verificar las categorías después de ejecutar el script:
-- SELECT * FROM categories ORDER BY name;

