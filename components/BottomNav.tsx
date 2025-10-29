import Link from 'next/link';
import { useRouter } from 'next/router';
import { FiHome, FiList, FiTag, FiPieChart } from 'react-icons/fi';

export default function BottomNav() {
  const r = useRouter();
  const items = [
    { href: '/', label: 'Home', icon: <FiHome /> },
    { href: '/expenses', label: 'Expenses', icon: <FiList /> },
    { href: '/categories', label: 'Categories', icon: <FiTag /> },
    { href: '/reports', label: 'Reports', icon: <FiPieChart /> },
  ];
  return (
    <div className="mobile-tabbar">
      <div className="tabs">
        {items.map(it => (
          <Link key={it.href} href={it.href} className={`tab ${r.pathname === it.href ? 'active' : ''}`}>
            <div style={{ fontSize: 18 }}>{it.icon}</div>
            <div>{it.label}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
