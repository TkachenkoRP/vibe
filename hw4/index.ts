type DeliveryMethod = "pickup" | "courier";

interface Order {
  name: string;
  price: number;
  quantity: number;
  deliveryMethod: DeliveryMethod;
  urgent: boolean;
}

function validateOrder(order: Order): string | null {
  if (order.name.trim() === "") {
    return "название не должно быть пустым";
  }

  if (!Number.isFinite(order.price) || order.price < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }

  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }

  return null;
}

function calculateOrder(order: Order) {
  const subtotal = order.price * order.quantity;
  const delivery = order.deliveryMethod === "courier" ? 300 : 0;
  const urgency = order.urgent ? 500 : 0;
  const total = subtotal + delivery + urgency;

  return { subtotal, delivery, urgency, total };
}

function printOrder(order: Order): void {
  const error = validateOrder(order);

  if (error !== null) {
    console.log(`Ошибка заказа «${order.name}»: ${error}`);
    return;
  }

  const result = calculateOrder(order);
  console.log(
    `${order.name} | подытог: ${result.subtotal} | доставка: ${result.delivery} | срочность: ${result.urgency} | итого: ${result.total}`,
  );
}

const orders: Order[] = [
  {
    name: "Набор стикеров",
    price: 250,
    quantity: 4,
    deliveryMethod: "pickup",
    urgent: false,
  },
  {
    name: "Футболка",
    price: 1200,
    quantity: 2,
    deliveryMethod: "courier",
    urgent: true,
  },
  {
    name: "Значок",
    price: 150,
    quantity: 0,
    deliveryMethod: "pickup",
    urgent: false,
  },
  {
    name: "Плакат",
    price: -100,
    quantity: 1,
    deliveryMethod: "courier",
    urgent: false,
  },
];

for (const order of orders) {
  printOrder(order);
}
