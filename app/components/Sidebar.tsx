import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  TrendingUp,
  Activity,
  Receipt,
  Bell,
  Settings,
  LogOut
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/clients', label: 'Clients', icon: Users },
  { href: '/investments', label: 'Investissements', icon: TrendingUp },
  { href: '/trading', label: 'Trading Live', icon: Activity },
  { href: '/transactions', label: 'Transactions', icon: Receipt },
  { href: '/notifications', label: 'Notifications', icon: Bell },
  { href: '/settings', label: 'Paramètres', icon: Settings },
];

export default function Sidebar() {
  const { logout } = useApp();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className="bg-gray-800 w-64 min-h-screen p-4">
      <div className="mb-8">
        <h2 className="text-xl font-bold text-blue-400">Investment Demo</h2>
      </div>
      <nav>
        <ul>
          {menuItems.map((item) => (
            <li key={item.href} className="mb-2">
              <Link href={item.href} legacyBehavior>
                <a className="flex items-center px-4 py-2 text-gray-300 hover:bg-gray-700 rounded-lg transition-colors">
                  <item.icon size={20} className="mr-3" />
                  {item.label}
                </a>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto pt-8">
        <button
          onClick={handleLogout}
          className="flex items-center px-4 py-2 text-gray-300 hover:bg-gray-700 rounded-lg transition-colors w-full"
        >
          <LogOut size={20} className="mr-3" />
          Déconnexion
        </button>
      </div>
    </div>
  );
}