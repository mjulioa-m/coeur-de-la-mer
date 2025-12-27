const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://chjsnkpjaptlisheehlp.supabase.co';
// Usar service role key si está disponible, sino usar anon key
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNoanNua3BqYXB0bGlzaGVlaGxwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY1NjYyNzMsImV4cCI6MjA4MjE0MjI3M30.QrfKWmGnY-AQHIgbO1UzbwnLk7wh4M1pY8nY6fkHQjw';

if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
  console.warn('⚠️  ADVERTENCIA: No se encontró SUPABASE_SERVICE_ROLE_KEY en las variables de entorno.');
  console.warn('⚠️  La migración puede fallar debido a políticas RLS (Row Level Security).');
  console.warn('⚠️  Consulta scripts/MIGRACION.md para instrucciones detalladas.\n');
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Productos a insertar
const productos = [
  {
    name: "Rubor Doble Mia Ref R1602",
    link: "https://www.maquillajetrendyshop.com/rubor-doble-mia-ref-r1602/p?skuId=1178",
    images: [
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161898-800-auto?v=638957011010900000&width=800&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161899-800-auto?v=638957011010900000&width=800&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161900-800-auto?v=638957011010900000&width=800&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161901-800-auto?v=638957011010900000&width=800&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161902-800-auto?v=638957011010900000&width=800&height=auto&aspect=true"
    ],
    description: "Tono 01 peach // Tono 02 Rose",
    category: "Makeup",
    price_wholesale: 18000,
    total_cost: 18000,
    price_unit: 25000,
    total_sale: 25000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Rubor En Barra Barbie Vaquera Ref MT2381",
    link: "https://www.maquillajetrendyshop.com/rubor-en-barra-barbie-vaquera-mt2381/p?skuId=1175",
    images: [
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161826-800-auto?v=638956433372570000&width=800&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161827-800-auto?v=638956433372730000&width=800&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161828-800-auto?v=638956433372730000&width=800&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161829-800-auto?v=638956433372900000&width=800&height=auto&aspect=true"
    ],
    description: "Tono 01 Rose // Tono 04 Peach // Tono 06 Red",
    category: "Makeup",
    price_wholesale: 10000,
    total_cost: 10000,
    price_unit: 15000,
    total_sale: 15000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Corrector Magic Grande Ref MG11",
    link: "https://www.maquillajetrendyshop.com/corrector-magic-grande-ref-mg11/p?skuId=220",
    images: [
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161558-600-auto?v=638938117698870000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161559-600-auto?v=638938117699030000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161560-800-auto?v=638938117449570000&width=800&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161561-600-auto?v=638938117699200000&width=600&height=auto&aspect=true"
    ],
    description: "10 tonos",
    category: "Makeup",
    price_wholesale: 18000,
    total_cost: 18000,
    price_unit: 30000,
    total_sale: 30000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Corrector Magic Mini Ref CMT547",
    link: "https://www.maquillajetrendyshop.com/corrector-magic-mini-ref-cmt547/p?skuId=684",
    images: [
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161774-600-auto?v=638941717364500000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161775-600-auto?v=638941717364670000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161776-600-auto?v=638941717495800000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161777-600-auto?v=638941717364670000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161778-600-auto?v=638941717364670000&width=600&height=auto&aspect=true"
    ],
    description: "10 tonos",
    category: "Makeup",
    price_wholesale: 5000,
    total_cost: 5000,
    price_unit: 12000,
    total_sale: 12000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Corrector Neutralizador Naranja Bear Ref BCN1483",
    link: null,
    images: [],
    description: "Tono Naranja",
    category: "Makeup",
    price_wholesale: 5000,
    total_cost: 5000,
    price_unit: 18000,
    total_sale: 18000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Corrector Neutralizador Verde Bear Ref BCV1482",
    link: null,
    images: [],
    description: "Tono verde",
    category: "Makeup",
    price_wholesale: 2000,
    total_cost: 2000,
    price_unit: 3000,
    total_sale: 3000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Banana Boom Polvos Sueltos Ref BBS2169",
    link: "https://www.maquillajetrendyshop.com/polvos-sueltos-banana-bbs2169/p",
    images: [
      "https://b2ctrendy.vtexassets.com/arquivos/ids/160816-800-auto?v=638786800852530000&width=800&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/160817-800-auto?v=638786800852700000&width=800&height=auto&aspect=true"
    ],
    description: "U",
    category: "Makeup",
    price_wholesale: 10000,
    total_cost: 10000,
    price_unit: 15000,
    total_sale: 15000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Polvos Sueltos Osito Teddy Ref PST1590",
    link: null,
    images: [],
    description: "U",
    category: "Makeup",
    price_wholesale: 4500,
    total_cost: 4500,
    price_unit: 8000,
    total_sale: 8000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Torre De Rubor, Iluminador Y Contorno Cat Face Ref KCF1673",
    link: "https://www.maquillajetrendyshop.com/torre-de-rubor-iluminador-y-contorno-cat-face-ref-kcf1673/p",
    images: [
      "https://b2ctrendy.vtexassets.com/arquivos/ids/159985-600-auto?v=638774806771730000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/159986-600-auto?v=638774806771730000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/159987-600-auto?v=638774806771730000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/159988-600-auto?v=638774806771730000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/159989-600-auto?v=638774806771730000&width=600&height=auto&aspect=true"
    ],
    description: "3 en 1",
    category: "Makeup",
    price_wholesale: 10000,
    total_cost: 10000,
    price_unit: 15000,
    total_sale: 15000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Rubor En Barra Mila Ref R1598",
    link: "https://www.maquillajetrendyshop.com/rubor-en-barra-mila-ref-r1598/p",
    images: [
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161306-600-auto?v=638901371448270000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161307-600-auto?v=638901371448400000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161308-600-auto?v=638901371448400000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161309-600-auto?v=638901371448570000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161310-600-auto?v=638901371448600000&width=600&height=auto&aspect=true"
    ],
    description: "Tono red",
    category: "Makeup",
    price_wholesale: 10000,
    total_cost: 10000,
    price_unit: 15000,
    total_sale: 15000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Fijador Trendy Cosmic Night Ref CN09",
    link: "https://www.maquillajetrendyshop.com/fijador-trendy-cosmic-night-ref-cn09/p",
    images: [
      "https://b2ctrendy.vtexassets.com/arquivos/ids/162322-600-auto?v=638987384180170000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/162323-600-auto?v=638987384180330000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/162324-600-auto?v=638987384180330000&width=600&height=auto&aspect=true"
    ],
    description: "U",
    category: "Makeup",
    price_wholesale: 17000,
    total_cost: 17000,
    price_unit: 25000,
    total_sale: 25000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Delineador de Ojos Y Labios Ref DOL2154",
    link: null,
    images: [],
    description: "21 tonos",
    category: "Makeup",
    price_wholesale: 1800,
    total_cost: 1800,
    price_unit: 3000,
    total_sale: 3000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Delineador Labios Individual Love Ref LLI1735",
    link: "https://www.maquillajetrendyshop.com/delineador-de-labios-individual-love-lips-ref-lli1735/p",
    images: [
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161017-600-auto?v=638820788426500000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161018-600-auto?v=638820788426670000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161019-600-auto?v=638820788426670000&width=600&height=auto&aspect=true"
    ],
    description: "12 tonos entre nudes y rojos",
    category: "Makeup",
    price_wholesale: 5000,
    total_cost: 5000,
    price_unit: 8000,
    total_sale: 8000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Labial Matte Teddy Ref LVT1589",
    link: "https://www.maquillajetrendyshop.com/labial-matte-teddy-ref-lvt1589/p",
    images: [
      "https://b2ctrendy.vtexassets.com/arquivos/ids/156218-600-auto?v=638615709418270000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/156252-600-auto?v=638788563755430000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/156283-600-auto?v=638788563756400000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/156305-600-auto?v=638788563756400000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/156314-600-auto?v=638788563756400000&width=600&height=auto&aspect=true"
    ],
    description: "8 tonos",
    category: "Makeup",
    price_wholesale: 5000,
    total_cost: 5000,
    price_unit: 10000,
    total_sale: 10000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Labial Mini Matte Beauty Glazed Ref B31",
    link: null,
    images: [],
    description: "10 tonos entre rosas y rojizos",
    category: "Makeup",
    price_wholesale: 2500,
    total_cost: 5000,
    price_unit: 5000,
    total_sale: 10000,
    stock: 2,
    supplier: "Trendy"
  },
  {
    name: "Brillo Glowy Lip Balm Beauty Glazed REF B176",
    link: null,
    images: [],
    description: "U",
    category: "Makeup",
    price_wholesale: 4000,
    total_cost: 4000,
    price_unit: 6000,
    total_sale: 6000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Mascarilla Hidratante De Labios Strawberry Ref HS24",
    link: null,
    images: [],
    description: "U",
    category: "Makeup",
    price_wholesale: 7000,
    total_cost: 7000,
    price_unit: 12000,
    total_sale: 12000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Brillo De Labios Aura Ref BAT1878",
    link: "https://www.maquillajetrendyshop.com/brillo-de-labios-aura-ref-bat1878/p?skuId=844",
    images: [
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161688-600-auto?v=638938268810000000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161689-600-auto?v=638938268661530000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161690-600-auto?v=638938268661530000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161691-600-auto?v=638938268661530000&width=600&height=auto&aspect=true"
    ],
    description: "6 tonos",
    category: "Makeup",
    price_wholesale: 12000,
    total_cost: 12000,
    price_unit: 20000,
    total_sale: 20000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Brillo Just Lips Balm Ref BJL1726",
    link: "https://www.maquillajetrendyshop.com/brillo-just-lips-balm-ref-bjl1726/p",
    images: [
      "https://b2ctrendy.vtexassets.com/arquivos/ids/160593-600-auto?v=638796355347000000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/160594-600-auto?v=638796355347170000&width=600&height=auto&aspect=true"
    ],
    description: "sabor sandia // sabor fresa",
    category: "Makeup",
    price_wholesale: 6000,
    total_cost: 6000,
    price_unit: 10000,
    total_sale: 10000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Lápiz Cejas Beauty Glazed REF B69",
    link: "https://www.maquillajetrendyshop.com/lapiz-para-cejas-beauty-glazed-ref-b69/p?skuId=561",
    images: [
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161676-600-auto?v=638938262769870000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161677-600-auto?v=638938262770200000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/161678-600-auto?v=638938259919330000&width=600&height=auto&aspect=true"
    ],
    description: "3 tonos",
    category: "Makeup",
    price_wholesale: 12000,
    total_cost: 12000,
    price_unit: 20000,
    total_sale: 20000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Gel Fijador de Cejas Glow Ref CBG2167",
    link: "https://www.maquillajetrendyshop.com/gel-fijador-de-cejas-glow-cbg2167/p",
    images: [
      "https://b2ctrendy.vtexassets.com/arquivos/ids/162295-600-auto?v=638987379512530000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/162296-600-auto?v=638987379512700000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/162297-600-auto?v=638987379512700000&width=600&height=auto&aspect=true"
    ],
    description: "U",
    category: "Makeup",
    price_wholesale: 10000,
    total_cost: 10000,
    price_unit: 15000,
    total_sale: 15000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Delineador Doble Cat Eye Ref CE10",
    link: "https://www.maquillajetrendyshop.com/delineador-doble-trendy-cat-eye-ref-ce10/p",
    images: [
      "https://b2ctrendy.vtexassets.com/arquivos/ids/160774-600-auto?v=638902749464570000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/160775-600-auto?v=638902749464730000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/160776-600-auto?v=638902749464730000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/160777-600-auto?v=638902749464730000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/160778-600-auto?v=638902749464730000&width=600&height=auto&aspect=true"
    ],
    description: "Negro",
    category: "Makeup",
    price_wholesale: 9000,
    total_cost: 9000,
    price_unit: 15000,
    total_sale: 15000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Lápiz de Ojos Ref EYE",
    link: null,
    images: [],
    description: "Tono marrón // tono negro",
    category: "Makeup",
    price_wholesale: 6000,
    total_cost: 6000,
    price_unit: 10000,
    total_sale: 10000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Pestañina Súper Look Ref PSL1374",
    link: "https://www.maquillajetrendyshop.com/pestanina-super-look-ref-psl1374/p",
    images: [
      "https://b2ctrendy.vtexassets.com/arquivos/ids/160935-600-auto?v=638820786343570000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/160936-600-auto?v=638820786343570000&width=600&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/160937-600-auto?v=638820786343730000&width=600&height=auto&aspect=true"
    ],
    description: "U",
    category: "Makeup",
    price_wholesale: 8000,
    total_cost: 8000,
    price_unit: 15000,
    total_sale: 15000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Sombra Chocolate Ref SCT1767",
    link: null,
    images: [],
    description: "Paleta pequeña",
    category: "Makeup",
    price_wholesale: 9000,
    total_cost: 9000,
    price_unit: 15000,
    total_sale: 15000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Sombra Vintage Ref SPV1777",
    link: "https://www.maquillajetrendyshop.com/sombra-vintage-ref-spv1777/p",
    images: [
      "https://b2ctrendy.vtexassets.com/arquivos/ids/160931-600-auto?v=638820785193400000&width=800&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/160932-600-auto?v=638820785193400000&width=800&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/160933-600-auto?v=638820785193400000&width=800&height=auto&aspect=true",
      "https://b2ctrendy.vtexassets.com/arquivos/ids/160934-600-auto?v=638820785193400000&width=800&height=auto&aspect=true"
    ],
    description: "Paleta mediana",
    category: "Makeup",
    price_wholesale: 18000,
    total_cost: 18000,
    price_unit: 30000,
    total_sale: 30000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Colágeno para Labios Ref. LAB01",
    link: null,
    images: [],
    description: "U",
    category: "Skincare",
    price_wholesale: 1200,
    total_cost: 1200,
    price_unit: 2000,
    total_sale: 2000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Colágeno Para Ojos Ref OJO01",
    link: null,
    images: [],
    description: "U",
    category: "Skincare",
    price_wholesale: 1200,
    total_cost: 1200,
    price_unit: 2000,
    total_sale: 2000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Mascarilla Aloe Mask Ref MAT1314",
    link: null,
    images: [],
    description: "U",
    category: "Skincare",
    price_wholesale: 10000,
    total_cost: 10000,
    price_unit: 15000,
    total_sale: 15000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Tónico De Rosas Y Manzanilla 145ml Envase Morado Presentación Provisional Ref TRM1399",
    link: null,
    images: [],
    description: "U",
    category: "Skincare",
    price_wholesale: 10000,
    total_cost: 10000,
    price_unit: 15000,
    total_sale: 15000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Tónico Agua de Rosas 240ml Ref ARG582",
    link: null,
    images: [],
    description: "U",
    category: "Skincare",
    price_wholesale: 12500,
    total_cost: 12500,
    price_unit: 20000,
    total_sale: 20000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Tarjetero Monedero Trendy Ref 1730",
    link: null,
    images: [],
    description: "7 tonos",
    category: "Accesorio",
    price_wholesale: 5500,
    total_cost: 5500,
    price_unit: 18000,
    total_sale: 18000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "Papeleta Anti Grasa Trendy Forget Shine Ref PFS1593",
    link: null,
    images: [],
    description: "U",
    category: "Skincare",
    price_wholesale: 6000,
    total_cost: 6000,
    price_unit: 10000,
    total_sale: 10000,
    stock: 1,
    supplier: "Trendy"
  },
  {
    name: "JABÓN ARANA",
    link: null,
    images: [],
    description: "U",
    category: "Skincare",
    price_wholesale: 18500,
    total_cost: 18500,
    price_unit: 20000,
    total_sale: 20000,
    stock: 1,
    supplier: "Arana Shop"
  }
];

// Función para normalizar categorías
function normalizeCategory(category) {
  const categoryMap = {
    'Makeup': 'Rostro',
    'Skincare': 'Skincare',
    'Accesorio': 'Accesorios'
  };
  return categoryMap[category] || category;
}

async function migrateProducts() {
  try {
    console.log('🚀 Iniciando migración de productos...\n');

    // 1. Eliminar todos los order_items primero (por las foreign keys)
    console.log('1️⃣ Eliminando order_items...');
    const { data: allItems, error: fetchItemsError } = await supabase
      .from('order_items')
      .select('id');
    
    if (fetchItemsError && fetchItemsError.code !== 'PGRST116') {
      console.error('❌ Error obteniendo order_items:', fetchItemsError);
      throw fetchItemsError;
    }
    
    if (allItems && allItems.length > 0) {
      const { error: deleteItemsError } = await supabase
        .from('order_items')
        .delete()
        .in('id', allItems.map(item => item.id));
      
      if (deleteItemsError) {
        console.error('❌ Error eliminando order_items:', deleteItemsError);
        throw deleteItemsError;
      }
      console.log(`   ✅ ${allItems.length} order_items eliminados`);
    } else {
      console.log('   ℹ️  No hay order_items para eliminar');
    }

    // 2. Eliminar todos los orders
    console.log('2️⃣ Eliminando orders...');
    const { data: allOrders, error: fetchOrdersError } = await supabase
      .from('orders')
      .select('id');
    
    if (fetchOrdersError && fetchOrdersError.code !== 'PGRST116') {
      console.error('❌ Error obteniendo orders:', fetchOrdersError);
      throw fetchOrdersError;
    }
    
    if (allOrders && allOrders.length > 0) {
      const { error: deleteOrdersError } = await supabase
        .from('orders')
        .delete()
        .in('id', allOrders.map(order => order.id));
      
      if (deleteOrdersError) {
        console.error('❌ Error eliminando orders:', deleteOrdersError);
        throw deleteOrdersError;
      }
      console.log(`   ✅ ${allOrders.length} orders eliminados`);
    } else {
      console.log('   ℹ️  No hay orders para eliminar');
    }

    // 3. Eliminar todos los products
    console.log('3️⃣ Eliminando products...');
    const { data: allProducts, error: fetchProductsError } = await supabase
      .from('products')
      .select('id');
    
    if (fetchProductsError && fetchProductsError.code !== 'PGRST116') {
      console.error('❌ Error obteniendo products:', fetchProductsError);
      throw fetchProductsError;
    }
    
    if (allProducts && allProducts.length > 0) {
      const { error: deleteProductsError } = await supabase
        .from('products')
        .delete()
        .in('id', allProducts.map(product => product.id));
      
      if (deleteProductsError) {
        console.error('❌ Error eliminando products:', deleteProductsError);
        throw deleteProductsError;
      }
      console.log(`   ✅ ${allProducts.length} products eliminados`);
    } else {
      console.log('   ℹ️  No hay products para eliminar');
    }

    // 4. Insertar nuevos productos
    console.log('4️⃣ Insertando nuevos productos...');
    
    const productsToInsert = productos.map(producto => {
      const images = producto.images.filter(img => img && img.trim() !== '-');
      const firstImage = images.length > 0 ? images[0] : 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop';
      
      return {
        name: producto.name,
        description: producto.description,
        price: producto.price_unit, // Precio en pesos colombianos
        original_price: producto.price_wholesale, // Precio al por mayor
        image: firstImage,
        images: images.length > 0 ? images : [firstImage],
        category: normalizeCategory(producto.category),
        in_stock: producto.stock > 0,
        rating: 0,
        reviews: 0
      };
    });

    const { data: insertedProducts, error: insertError } = await supabase
      .from('products')
      .insert(productsToInsert)
      .select();

    if (insertError) {
      console.error('❌ Error insertando productos:', insertError);
      throw insertError;
    }

    console.log(`✅ ${insertedProducts.length} productos insertados exitosamente\n`);
    console.log('🎉 Migración completada exitosamente!');
    
  } catch (error) {
    console.error('❌ Error en la migración:', error);
    process.exit(1);
  }
}

// Ejecutar la migración
migrateProducts();

