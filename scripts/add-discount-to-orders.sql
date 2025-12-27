-- Script SQL para agregar campos de descuento a la tabla orders
-- Ejecuta este script en el SQL Editor de Supabase Dashboard

BEGIN;

-- Agregar columnas de descuento a la tabla orders (si no existen)
DO $$ 
BEGIN
  -- Agregar discount_amount si no existe
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'orders' AND column_name = 'discount_amount'
  ) THEN
    ALTER TABLE orders ADD COLUMN discount_amount DECIMAL(10,2);
  END IF;

  -- Agregar discount_percentage si no existe
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'orders' AND column_name = 'discount_percentage'
  ) THEN
    ALTER TABLE orders ADD COLUMN discount_percentage DECIMAL(5,2);
  END IF;
END $$;

COMMIT;

-- Verificar que las columnas fueron agregadas:
-- SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'orders';

