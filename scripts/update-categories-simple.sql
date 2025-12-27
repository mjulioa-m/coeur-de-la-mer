-- Script SQL SIMPLE para actualizar categorías en Supabase
-- Ejecuta este script en el SQL Editor de Supabase Dashboard
--
-- Este script:
-- 1. Elimina las categorías que no se usan: Ojos, Labios, Cabello
-- 2. Crea las nuevas categorías que se están usando: Skincare
-- 3. Mantiene las categorías existentes: Rostro, Accesorios

BEGIN;

-- Eliminar categorías que no se usan (solo si no hay productos asociados)
DELETE FROM categories 
WHERE name IN ('Ojos', 'Labios', 'Cabello')
AND NOT EXISTS (
  SELECT 1 FROM products WHERE products.category = categories.name
);

-- Insertar nuevas categorías (si no existen)
-- La tabla requiere 'name' y 'slug' (NOT NULL)
INSERT INTO categories (name, slug)
SELECT 'Skincare', 'skincare'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Skincare');

INSERT INTO categories (name, slug)
SELECT 'Rostro', 'rostro'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Rostro');

INSERT INTO categories (name, slug)
SELECT 'Accesorios', 'accesorios'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Accesorios');

COMMIT;

-- Para verificar las categorías después:
-- SELECT * FROM categories ORDER BY name;

