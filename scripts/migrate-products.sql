-- Script SQL para migrar productos en Supabase
-- Ejecuta este script en el SQL Editor de Supabase Dashboard

BEGIN;

-- 1. Eliminar todos los order_items
DELETE FROM order_items;

-- 2. Eliminar todos los orders
DELETE FROM orders;

-- 3. Eliminar todos los products
DELETE FROM products;

-- 4. Insertar nuevos productos
INSERT INTO products (name, description, price, original_price, image, images, category, in_stock, rating, reviews)
VALUES
  ('Rubor Doble Mia Ref R1602', 'Tono 01 peach // Tono 02 Rose', 25000, 18000, 
   'https://b2ctrendy.vtexassets.com/arquivos/ids/161898-800-auto?v=638957011010900000&width=800&height=auto&aspect=true',
   ARRAY[
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161898-800-auto?v=638957011010900000&width=800&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161899-800-auto?v=638957011010900000&width=800&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161900-800-auto?v=638957011010900000&width=800&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161901-800-auto?v=638957011010900000&width=800&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161902-800-auto?v=638957011010900000&width=800&height=auto&aspect=true'
   ],
   'Rostro', true, 0, 0),
   
  ('Rubor En Barra Barbie Vaquera Ref MT2381', 'Tono 01 Rose // Tono 04 Peach // Tono 06 Red', 15000, 10000,
   'https://b2ctrendy.vtexassets.com/arquivos/ids/161826-800-auto?v=638956433372570000&width=800&height=auto&aspect=true',
   ARRAY[
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161826-800-auto?v=638956433372570000&width=800&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161827-800-auto?v=638956433372730000&width=800&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161828-800-auto?v=638956433372730000&width=800&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161829-800-auto?v=638956433372900000&width=800&height=auto&aspect=true'
   ],
   'Rostro', true, 0, 0),
   
  ('Corrector Magic Grande Ref MG11', '10 tonos', 30000, 18000,
   'https://b2ctrendy.vtexassets.com/arquivos/ids/161558-600-auto?v=638938117698870000&width=600&height=auto&aspect=true',
   ARRAY[
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161558-600-auto?v=638938117698870000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161559-600-auto?v=638938117699030000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161560-800-auto?v=638938117449570000&width=800&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161561-600-auto?v=638938117699200000&width=600&height=auto&aspect=true'
   ],
   'Rostro', true, 0, 0),
   
  ('Corrector Magic Mini Ref CMT547', '10 tonos', 12000, 5000,
   'https://b2ctrendy.vtexassets.com/arquivos/ids/161774-600-auto?v=638941717364500000&width=600&height=auto&aspect=true',
   ARRAY[
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161774-600-auto?v=638941717364500000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161775-600-auto?v=638941717364670000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161776-600-auto?v=638941717495800000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161777-600-auto?v=638941717364670000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161778-600-auto?v=638941717364670000&width=600&height=auto&aspect=true'
   ],
   'Rostro', true, 0, 0),
   
  ('Corrector Neutralizador Naranja Bear Ref BCN1483', 'Tono Naranja', 18000, 5000,
   'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop',
   ARRAY['https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop'],
   'Rostro', true, 0, 0),
   
  ('Corrector Neutralizador Verde Bear Ref BCV1482', 'Tono verde', 3000, 2000,
   'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop',
   ARRAY['https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop'],
   'Rostro', true, 0, 0),
   
  ('Banana Boom Polvos Sueltos Ref BBS2169', 'U', 15000, 10000,
   'https://b2ctrendy.vtexassets.com/arquivos/ids/160816-800-auto?v=638786800852530000&width=800&height=auto&aspect=true',
   ARRAY[
     'https://b2ctrendy.vtexassets.com/arquivos/ids/160816-800-auto?v=638786800852530000&width=800&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/160817-800-auto?v=638786800852700000&width=800&height=auto&aspect=true'
   ],
   'Rostro', true, 0, 0),
   
  ('Polvos Sueltos Osito Teddy Ref PST1590', 'U', 8000, 4500,
   'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop',
   ARRAY['https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop'],
   'Rostro', true, 0, 0),
   
  ('Torre De Rubor, Iluminador Y Contorno Cat Face Ref KCF1673', '3 en 1', 15000, 10000,
   'https://b2ctrendy.vtexassets.com/arquivos/ids/159985-600-auto?v=638774806771730000&width=600&height=auto&aspect=true',
   ARRAY[
     'https://b2ctrendy.vtexassets.com/arquivos/ids/159985-600-auto?v=638774806771730000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/159986-600-auto?v=638774806771730000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/159987-600-auto?v=638774806771730000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/159988-600-auto?v=638774806771730000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/159989-600-auto?v=638774806771730000&width=600&height=auto&aspect=true'
   ],
   'Rostro', true, 0, 0),
   
  ('Rubor En Barra Mila Ref R1598', 'Tono red', 15000, 10000,
   'https://b2ctrendy.vtexassets.com/arquivos/ids/161306-600-auto?v=638901371448270000&width=600&height=auto&aspect=true',
   ARRAY[
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161306-600-auto?v=638901371448270000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161307-600-auto?v=638901371448400000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161308-600-auto?v=638901371448400000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161309-600-auto?v=638901371448570000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161310-600-auto?v=638901371448600000&width=600&height=auto&aspect=true'
   ],
   'Rostro', true, 0, 0),
   
  ('Fijador Trendy Cosmic Night Ref CN09', 'U', 25000, 17000,
   'https://b2ctrendy.vtexassets.com/arquivos/ids/162322-600-auto?v=638987384180170000&width=600&height=auto&aspect=true',
   ARRAY[
     'https://b2ctrendy.vtexassets.com/arquivos/ids/162322-600-auto?v=638987384180170000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/162323-600-auto?v=638987384180330000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/162324-600-auto?v=638987384180330000&width=600&height=auto&aspect=true'
   ],
   'Rostro', true, 0, 0),
   
  ('Delineador de Ojos Y Labios Ref DOL2154', '21 tonos', 3000, 1800,
   'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop',
   ARRAY['https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop'],
   'Rostro', true, 0, 0),
   
  ('Delineador Labios Individual Love Ref LLI1735', '12 tonos entre nudes y rojos', 8000, 5000,
   'https://b2ctrendy.vtexassets.com/arquivos/ids/161017-600-auto?v=638820788426500000&width=600&height=auto&aspect=true',
   ARRAY[
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161017-600-auto?v=638820788426500000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161018-600-auto?v=638820788426670000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161019-600-auto?v=638820788426670000&width=600&height=auto&aspect=true'
   ],
   'Rostro', true, 0, 0),
   
  ('Labial Matte Teddy Ref LVT1589', '8 tonos', 10000, 5000,
   'https://b2ctrendy.vtexassets.com/arquivos/ids/156218-600-auto?v=638615709418270000&width=600&height=auto&aspect=true',
   ARRAY[
     'https://b2ctrendy.vtexassets.com/arquivos/ids/156218-600-auto?v=638615709418270000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/156252-600-auto?v=638788563755430000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/156283-600-auto?v=638788563756400000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/156305-600-auto?v=638788563756400000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/156314-600-auto?v=638788563756400000&width=600&height=auto&aspect=true'
   ],
   'Rostro', true, 0, 0),
   
  ('Labial Mini Matte Beauty Glazed Ref B31', '10 tonos entre rosas y rojizos', 5000, 2500,
   'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop',
   ARRAY['https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop'],
   'Rostro', true, 0, 0),
   
  ('Brillo Glowy Lip Balm Beauty Glazed REF B176', 'U', 6000, 4000,
   'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop',
   ARRAY['https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop'],
   'Rostro', true, 0, 0),
   
  ('Mascarilla Hidratante De Labios Strawberry Ref HS24', 'U', 12000, 7000,
   'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop',
   ARRAY['https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop'],
   'Rostro', true, 0, 0),
   
  ('Brillo De Labios Aura Ref BAT1878', '6 tonos', 20000, 12000,
   'https://b2ctrendy.vtexassets.com/arquivos/ids/161688-600-auto?v=638938268810000000&width=600&height=auto&aspect=true',
   ARRAY[
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161688-600-auto?v=638938268810000000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161689-600-auto?v=638938268661530000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161690-600-auto?v=638938268661530000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161691-600-auto?v=638938268661530000&width=600&height=auto&aspect=true'
   ],
   'Rostro', true, 0, 0),
   
  ('Brillo Just Lips Balm Ref BJL1726', 'sabor sandia // sabor fresa', 10000, 6000,
   'https://b2ctrendy.vtexassets.com/arquivos/ids/160593-600-auto?v=638796355347000000&width=600&height=auto&aspect=true',
   ARRAY[
     'https://b2ctrendy.vtexassets.com/arquivos/ids/160593-600-auto?v=638796355347000000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/160594-600-auto?v=638796355347170000&width=600&height=auto&aspect=true'
   ],
   'Rostro', true, 0, 0),
   
  ('Lápiz Cejas Beauty Glazed REF B69', '3 tonos', 20000, 12000,
   'https://b2ctrendy.vtexassets.com/arquivos/ids/161676-600-auto?v=638938262769870000&width=600&height=auto&aspect=true',
   ARRAY[
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161676-600-auto?v=638938262769870000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161677-600-auto?v=638938262770200000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/161678-600-auto?v=638938259919330000&width=600&height=auto&aspect=true'
   ],
   'Rostro', true, 0, 0),
   
  ('Gel Fijador de Cejas Glow Ref CBG2167', 'U', 15000, 10000,
   'https://b2ctrendy.vtexassets.com/arquivos/ids/162295-600-auto?v=638987379512530000&width=600&height=auto&aspect=true',
   ARRAY[
     'https://b2ctrendy.vtexassets.com/arquivos/ids/162295-600-auto?v=638987379512530000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/162296-600-auto?v=638987379512700000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/162297-600-auto?v=638987379512700000&width=600&height=auto&aspect=true'
   ],
   'Rostro', true, 0, 0),
   
  ('Delineador Doble Cat Eye Ref CE10', 'Negro', 15000, 9000,
   'https://b2ctrendy.vtexassets.com/arquivos/ids/160774-600-auto?v=638902749464570000&width=600&height=auto&aspect=true',
   ARRAY[
     'https://b2ctrendy.vtexassets.com/arquivos/ids/160774-600-auto?v=638902749464570000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/160775-600-auto?v=638902749464730000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/160776-600-auto?v=638902749464730000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/160777-600-auto?v=638902749464730000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/160778-600-auto?v=638902749464730000&width=600&height=auto&aspect=true'
   ],
   'Rostro', true, 0, 0),
   
  ('Lápiz de Ojos Ref EYE', 'Tono marrón // tono negro', 10000, 6000,
   'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop',
   ARRAY['https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop'],
   'Rostro', true, 0, 0),
   
  ('Pestañina Súper Look Ref PSL1374', 'U', 15000, 8000,
   'https://b2ctrendy.vtexassets.com/arquivos/ids/160935-600-auto?v=638820786343570000&width=600&height=auto&aspect=true',
   ARRAY[
     'https://b2ctrendy.vtexassets.com/arquivos/ids/160935-600-auto?v=638820786343570000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/160936-600-auto?v=638820786343570000&width=600&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/160937-600-auto?v=638820786343730000&width=600&height=auto&aspect=true'
   ],
   'Rostro', true, 0, 0),
   
  ('Sombra Chocolate Ref SCT1767', 'Paleta pequeña', 15000, 9000,
   'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop',
   ARRAY['https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop'],
   'Rostro', true, 0, 0),
   
  ('Sombra Vintage Ref SPV1777', 'Paleta mediana', 30000, 18000,
   'https://b2ctrendy.vtexassets.com/arquivos/ids/160931-600-auto?v=638820785193400000&width=800&height=auto&aspect=true',
   ARRAY[
     'https://b2ctrendy.vtexassets.com/arquivos/ids/160931-600-auto?v=638820785193400000&width=800&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/160932-600-auto?v=638820785193400000&width=800&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/160933-600-auto?v=638820785193400000&width=800&height=auto&aspect=true',
     'https://b2ctrendy.vtexassets.com/arquivos/ids/160934-600-auto?v=638820785193400000&width=800&height=auto&aspect=true'
   ],
   'Rostro', true, 0, 0),
   
  ('Colágeno para Labios Ref. LAB01', 'U', 2000, 1200,
   'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop',
   ARRAY['https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop'],
   'Skincare', true, 0, 0),
   
  ('Colágeno Para Ojos Ref OJO01', 'U', 2000, 1200,
   'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop',
   ARRAY['https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop'],
   'Skincare', true, 0, 0),
   
  ('Mascarilla Aloe Mask Ref MAT1314', 'U', 15000, 10000,
   'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop',
   ARRAY['https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop'],
   'Skincare', true, 0, 0),
   
  ('Tónico De Rosas Y Manzanilla 145ml Envase Morado Presentación Provisional Ref TRM1399', 'U', 15000, 10000,
   'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop',
   ARRAY['https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop'],
   'Skincare', true, 0, 0),
   
  ('Tónico Agua de Rosas 240ml Ref ARG582', 'U', 20000, 12500,
   'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop',
   ARRAY['https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop'],
   'Skincare', true, 0, 0),
   
  ('Tarjetero Monedero Trendy Ref 1730', '7 tonos', 18000, 5500,
   'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop',
   ARRAY['https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop'],
   'Accesorios', true, 0, 0),
   
  ('Papeleta Anti Grasa Trendy Forget Shine Ref PFS1593', 'U', 10000, 6000,
   'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop',
   ARRAY['https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop'],
   'Skincare', true, 0, 0),
   
  ('JABÓN ARANA', 'U', 20000, 18500,
   'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop',
   ARRAY['https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop'],
   'Skincare', true, 0, 0);

COMMIT;

