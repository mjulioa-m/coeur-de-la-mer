'use client';

import { CheckCircle2, Circle, Package, CreditCard, Warehouse, Truck, CheckCircle } from 'lucide-react';
import { OrderStatus } from '../lib/orders';

interface OrderTrackingProps {
  status: OrderStatus;
}

const statusSteps: { status: OrderStatus; label: string; icon: React.ReactNode; description: string }[] = [
  {
    status: 'pendiente',
    label: 'Pendiente',
    icon: <Circle className="w-5 h-5" />,
    description: 'Esperando confirmación de pago',
  },
  {
    status: 'pagado',
    label: 'Pagado',
    icon: <CreditCard className="w-5 h-5" />,
    description: 'Pago confirmado',
  },
  {
    status: 'en_bodega',
    label: 'En Bodega',
    icon: <Warehouse className="w-5 h-5" />,
    description: 'Preparando tu pedido',
  },
  {
    status: 'en_camino',
    label: 'En Camino',
    icon: <Truck className="w-5 h-5" />,
    description: 'Tu pedido está en tránsito',
  },
  {
    status: 'entregado',
    label: 'Entregado',
    icon: <CheckCircle className="w-5 h-5" />,
    description: 'Pedido entregado exitosamente',
  },
];

const statusOrder: OrderStatus[] = ['pendiente', 'pagado', 'en_bodega', 'en_camino', 'entregado'];

export default function OrderTracking({ status }: OrderTrackingProps) {
  // Si el pedido está cancelado, mostrar un estado diferente
  if (status === 'cancelled') {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center space-x-2 text-red-800">
          <Circle className="w-5 h-5" />
          <span className="font-semibold">Pedido Cancelado</span>
        </div>
      </div>
    );
  }

  const currentStatusIndex = statusOrder.indexOf(status);

  return (
    <div className="w-full">
      <div className="relative">
        {/* Línea de progreso */}
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200">
          <div
            className="h-full bg-black transition-all duration-500"
            style={{ width: `${(currentStatusIndex / (statusOrder.length - 1)) * 100}%` }}
          />
        </div>

        {/* Pasos */}
        <div className="relative flex justify-between">
          {statusSteps.map((step, index) => {
            const stepIndex = statusOrder.indexOf(step.status);
            const isCompleted = stepIndex <= currentStatusIndex;
            const isCurrent = stepIndex === currentStatusIndex;

            return (
              <div key={step.status} className="flex flex-col items-center flex-1">
                {/* Icono */}
                <div
                  className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                    isCompleted
                      ? 'bg-black border-black text-white shadow-lg'
                      : 'bg-white border-gray-300 text-gray-400'
                  } ${isCurrent ? 'ring-4 ring-stone-200 ring-offset-2' : ''}`}
                >
                  {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : step.icon}
                </div>

                {/* Label y descripción */}
                <div className="mt-3 text-center max-w-[120px]">
                  <p
                    className={`text-sm font-semibold ${
                      isCompleted ? 'text-gray-900' : 'text-gray-400'
                    }`}
                  >
                    {step.label}
                  </p>
                  {isCurrent && (
                    <p className="text-xs text-gray-600 mt-1">{step.description}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

