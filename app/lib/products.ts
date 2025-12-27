import { supabase } from './supabase';
import { Product } from '../types/product';

// Mapear los datos de Supabase al tipo Product
function mapProductFromDB(data: any): Product {
  return {
    id: data.id,
    name: data.name,
    description: data.description,
    longDescription: data.long_description || undefined,
    price: parseFloat(data.price),
    originalPrice: data.original_price ? parseFloat(data.original_price) : undefined,
    image: data.image,
    images: data.images || undefined,
    category: data.category,
    rating: parseFloat(data.rating || 0),
    reviews: data.reviews || 0,
    inStock: data.in_stock ?? true,
    colors: data.colors || undefined,
    tags: data.tags || undefined,
    features: data.features || undefined,
    benefits: data.benefits || undefined,
    ingredients: data.ingredients || undefined,
    howToUse: data.how_to_use || undefined,
    weight: data.weight || undefined,
    dimensions: data.dimensions || undefined,
  };
}

export async function getAllProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching products:', error);
    throw error;
  }

  return data.map(mapProductFromDB);
}

export async function getProductById(id: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching product:', error);
    return null;
  }

  return data ? mapProductFromDB(data) : null;
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('category', category)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching products by category:', error);
    throw error;
  }

  return data.map(mapProductFromDB);
}

export async function searchProducts(query: string): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .or(`name.ilike.%${query}%,description.ilike.%${query}%`)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error searching products:', error);
    throw error;
  }

  return data.map(mapProductFromDB);
}

export async function getCategories(): Promise<string[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('name')
    .order('name', { ascending: true });

  if (error) {
    console.error('Error fetching categories:', error);
    return ['Todos', 'Ojos', 'Rostro', 'Labios', 'Cabello', 'Accesorios'];
  }

  return ['Todos', ...data.map((cat) => cat.name)];
}

// Obtener productos recomendados excluyendo los que ya están en el carrito
export async function getRecommendedProducts(excludeIds: string[] = [], limit: number = 3): Promise<Product[]> {
  try {
    // Obtener más productos para poder excluir y seleccionar aleatoriamente
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('in_stock', true)
      .order('created_at', { ascending: false })
      .limit(20); // Obtener más para tener opciones después de excluir

    if (error) {
      console.error('Error fetching recommended products:', error);
      return [];
    }

    // Filtrar productos que no están en el carrito
    const filtered = data.filter((item) => !excludeIds.includes(item.id));

    // Mezclar aleatoriamente y tomar los primeros 'limit'
    const shuffled = filtered.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, limit).map(mapProductFromDB);
  } catch (error) {
    console.error('Error in getRecommendedProducts:', error);
    return [];
  }
}

