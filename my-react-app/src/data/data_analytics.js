
const users = [
  { id: 1, name: "Amit", country: "India", premium: true },
  { id: 2, name: "John", country: "USA", premium: false },
  { id: 3, name: "Riya", country: "India", premium: true },
  { id: 4, country: "Germany", premium: false }, 
  { id: 5, name: "Neha", country: "India", premium: false },
];

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 1000 },
  { id: 2, name: "E-book", category: "Digital", price: 15 },
  { id: 3, category: "Fashion", price: 200 }, 
  { id: 4, name: "Headphones", category: "Electronics", price: 120 },
  { id: 5, name: "Course", category: "Digital", price: 50 },
];

const orders = [
  { orderId: 1, userId: 1, productId: 1, quantity: 2 },
  { orderId: 2, userId: 2, productId: 2, quantity: 1 },
  { orderId: 3, userId: 1, productId: 4, quantity: 3 },
  { orderId: 4, userId: 5, productId: 5, quantity: 4 },
  { orderId: 5, userId: 3, productId: 3, quantity: 2 },
  { orderId: 6, userId: 9, productId: 2, quantity: 1 }, 
];

// ✅ Step 2: Clean data
const validOrders = orders.filter(
  (order) =>
    users.some((u) => u.id === order.userId) &&
    products.some((p) => p.id === order.productId)
);

// ✅ Step 3: Compute analytics using .reduce()

// 1. Total revenue
const totalRevenue = validOrders.reduce((acc, order) => {
  const product = products.find((p) => p.id === order.productId);
  return acc + product.price * order.quantity;
}, 0);

// 2. Total items sold
const totalItemsSold = validOrders.reduce((acc, order) => acc + order.quantity, 0);

// 3. Revenue by country
const revenueByCountry = validOrders.reduce((acc, order) => {
  const user = users.find((u) => u.id === order.userId);
  const product = products.find((p) => p.id === order.productId);
  const revenue = product.price * order.quantity;
  acc[user.country] = (acc[user.country] || 0) + revenue;
  return acc;
}, {});

// 4. Top spending user
const userSpending = validOrders.reduce((acc, order) => {
  const user = users.find((u) => u.id === order.userId);
  const product = products.find((p) => p.id === order.productId);
  const revenue = product.price * order.quantity;
  acc[user.id] = (acc[user.id] || 0) + revenue;
  return acc;
}, {});

const topUserId = Object.keys(userSpending).reduce((a, b) =>
  userSpending[a] > userSpending[b] ? a : b
);

const topSpendingUser = users.find((u) => u.id === parseInt(topUserId));

// 5. Most sold product
const productSales = validOrders.reduce((acc, order) => {
  acc[order.productId] = (acc[order.productId] || 0) + order.quantity;
  return acc;
}, {});

const topProductId = Object.keys(productSales).reduce((a, b) =>
  productSales[a] > productSales[b] ? a : b
);

const mostSoldProduct = products.find((p) => p.id === parseInt(topProductId));

// 6. Average order value
const averageOrderValue = totalRevenue / validOrders.length;

// ✅ Step 4: .map() new product array with 10% GST
const productsWithGST = products.map((product) => ({
  name: product.name || "Unknown",
  category: product.category,
  priceWithGST: +(product.price * 1.1).toFixed(2),
}));

export {
  totalRevenue,
  totalItemsSold,
  revenueByCountry,
  topSpendingUser,
  mostSoldProduct,
  averageOrderValue,
  productsWithGST,
};
