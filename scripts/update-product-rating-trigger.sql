-- Script SQL para crear un trigger que actualice automáticamente 
-- el rating y el número de reseñas en la tabla products
-- Ejecuta este script en el SQL Editor de Supabase Dashboard

BEGIN;

-- Función que actualiza el rating y reviews de un producto
CREATE OR REPLACE FUNCTION update_product_rating()
RETURNS TRIGGER AS $$
BEGIN
  -- Calcular el rating promedio y el número de reseñas
  UPDATE products
  SET 
    rating = (
      SELECT COALESCE(AVG(rating), 0)
      FROM reviews
      WHERE product_id = COALESCE(NEW.product_id, OLD.product_id)
    ),
    reviews = (
      SELECT COUNT(*)
      FROM reviews
      WHERE product_id = COALESCE(NEW.product_id, OLD.product_id)
    )
  WHERE id = COALESCE(NEW.product_id, OLD.product_id);

  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- Eliminar triggers existentes si existen
DROP TRIGGER IF EXISTS trigger_update_product_rating_on_insert ON reviews;
DROP TRIGGER IF EXISTS trigger_update_product_rating_on_update ON reviews;
DROP TRIGGER IF EXISTS trigger_update_product_rating_on_delete ON reviews;

-- Crear trigger para INSERT
CREATE TRIGGER trigger_update_product_rating_on_insert
  AFTER INSERT ON reviews
  FOR EACH ROW
  EXECUTE FUNCTION update_product_rating();

-- Crear trigger para UPDATE
CREATE TRIGGER trigger_update_product_rating_on_update
  AFTER UPDATE ON reviews
  FOR EACH ROW
  EXECUTE FUNCTION update_product_rating();

-- Crear trigger para DELETE
CREATE TRIGGER trigger_update_product_rating_on_delete
  AFTER DELETE ON reviews
  FOR EACH ROW
  EXECUTE FUNCTION update_product_rating();

-- Actualizar todos los productos existentes con sus ratings actuales
UPDATE products
SET 
  rating = COALESCE((
    SELECT AVG(rating)
    FROM reviews
    WHERE reviews.product_id = products.id
  ), 0),
  reviews = COALESCE((
    SELECT COUNT(*)
    FROM reviews
    WHERE reviews.product_id = products.id
  ), 0);

COMMIT;

