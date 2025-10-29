import Link from 'next/link';
import { FiHome, FiList, FiTag, FiPieChart, FiPocket } from 'react-icons/fi';

export default function Nav() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link href="/" className="brand" style={{ display:'inline-flex', alignItems:'center', gap:8 }}>
          <FiPocket /> Expense Tracker
        </Link>
        <div className="links">
          <Link href="/"><FiHome /> <span className="hide-sm">Dashboard</span></Link>
          <Link href="/expenses"><FiList /> <span className="hide-sm">Expenses</span></Link>
          <Link href="/categories"><FiTag /> <span className="hide-sm">Categories</span></Link>
          <Link href="/reports"><FiPieChart /> <span className="hide-sm">Reports</span></Link>
        </div>
      </div>
    </nav>
  );
}
