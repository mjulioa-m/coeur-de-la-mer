import { supabase } from './supabase';
import { CartItem } from '../types/product';

export type OrderStatus = 'pendiente' | 'pagado' | 'en_bodega' | 'en_camino' | 'entregado' | 'cancelled';

export interface Order {
  id: string;
  user_id: string | null;
  total: number;
  discount_amount?: number;
  discount_percentage?: number;
  shipping: number;
  status: OrderStatus;
  shipping_address: any;
  payment_method: string | null;
  created_at: string;
  updated_at: string;
  order_items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price: number;
  product?: {
    name: string;
    image: string;
  };
}

export async function createOrder(
  userId: string | null,
  cartItems: CartItem[],
  total: number,
  shipping: number,
  shippingAddress?: any,
  paymentMethod?: string,
  discountAmount?: number,
  discountPercentage?: number,
  discountId?: string
): Promise<{ data: Order | null; error: any }> {
  // Crear el pedido
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      user_id: userId,
      total,
      discount_amount: discountAmount || null,
      discount_percentage: discountPercentage || null,
      shipping,
      status: 'pendiente',
      shipping_address: shippingAddress || null,
      payment_method: paymentMethod || null,
    })
    .select()
    .single();

  if (orderError || !order) {
    return { data: null, error: orderError };
  }

  // Crear los items del pedido
  const orderItems = cartItems.map((item) => ({
    order_id: order.id,
    product_id: item.id,
    quantity: item.quantity,
    price: item.price,
  }));

  const { error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItems);

  if (itemsError) {
    // Si falla, eliminar el pedido creado
    await supabase.from('orders').delete().eq('id', order.id);
    return { data: null, error: itemsError };
  }

  return { data: order, error: null };
}

export async function getUserOrders(userId: string): Promise<Order[]> {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      *,
      order_items (
        *,
        product:products (name, image)
      )
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching orders:', error);
    return [];
  }

  return data || [];
}

export async function getOrderById(orderId: string): Promise<Order | null> {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      *,
      order_items (
        *,
        product:products (name, image)
      )
    `)
    .eq('id', orderId)
    .single();

  if (error || !data) {
    return null;
  }

  return data;
}

export async function hasUserPurchasedProduct(userId: string, productId: string): Promise<boolean> {
  // Obtenemos los pedidos del usuario que estén en estado "entregado"
  const { data: orders, error: ordersError } = await supabase
    .from('orders')
    .select('id')
    .eq('user_id', userId)
    .eq('status', 'entregado');

  if (ordersError || !orders || orders.length === 0) {
    return false;
  }

  const orderIds = orders.map(order => order.id);

  // Verificamos si hay algún order_item con este product_id en esos pedidos entregados
  const { data, error } = await supabase
    .from('order_items')
    .select('id')
    .eq('product_id', productId)
    .in('order_id', orderIds)
    .limit(1);

  if (error) {
    console.error('Error checking if user purchased product:', error);
    return false;
  }

  return (data && data.length > 0) || false;
}

