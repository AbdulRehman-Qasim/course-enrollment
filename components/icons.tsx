import { FiHome, FiList, FiTag, FiPieChart, FiDollarSign, FiShoppingCart, FiTruck, FiWifi, FiCoffee } from 'react-icons/fi';

export function categoryIcon(name?: string) {
  const n = (name || '').toLowerCase();
  if (n.includes('food') || n.includes('grocery') || n.includes('meal')) return <FiShoppingCart />;
  if (n.includes('bill') || n.includes('utility') || n.includes('internet') || n.includes('wifi')) return <FiWifi />;
  if (n.includes('transport') || n.includes('travel') || n.includes('uber') || n.includes('bus')) return <FiTruck />;
  if (n.includes('coffee') || n.includes('tea')) return <FiCoffee />;
  if (n.includes('shop') || n.includes('market')) return <FiShoppingCart />;
  return <FiTag />;
}
