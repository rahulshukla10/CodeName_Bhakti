import { Outlet, Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Layout() {
  const location = useLocation();
  const { t } = useTranslation();

  const navItems = [
    { path: '/', label: t('navigation.home'), icon: '🏠' },
    { path: '/mandirs', label: t('navigation.mandirs'), icon: '🕉️' },
    { path: '/events', label: t('navigation.events'), icon: '📅' },
    { path: '/donations', label: t('navigation.donations'), icon: '❤️' },
    { path: '/profile', label: t('navigation.profile'), icon: '👤' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-primary-600">Bhakti Hub</h1>
            </div>
            <div className="flex space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center px-3 py-2 text-sm font-medium ${
                    location.pathname === item.path
                      ? 'text-primary-600 border-b-2 border-primary-600'
                      : 'text-gray-700 hover:text-primary-600'
                  }`}
                >
                  <span className="mr-2">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 bg-gray-50">
        <Outlet />
      </main>
    </div>
  );
}

