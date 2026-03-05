import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { BarChart3, Users, PackageSearch, ShoppingBag, Settings, LogOut } from 'lucide-react';
import { useEffect } from 'react';
import { AuthService } from '../services/api';

const navItemBase =
  'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors';

const navItemInactive = 'text-slate-300 hover:bg-slate-800 hover:text-white';
const navItemActive = 'bg-slate-900 text-white';

export default function AdminLayout() {
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await AuthService.me();
      } catch {
        navigate('/login');
      }
    };

    checkAuth();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex bg-slate-950 text-slate-100">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 bg-slate-950/80 backdrop-blur-xl flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
              MO
            </div>
            <div>
              <p className="text-sm font-semibold tracking-wide">MyOfficeHub</p>
              <p className="text-[11px] text-slate-400">Admin Console</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-2">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${navItemBase} ${isActive ? navItemActive : navItemInactive}`
            }
          >
            <BarChart3 className="h-4 w-4" />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/users"
            className={({ isActive }) =>
              `${navItemBase} ${isActive ? navItemActive : navItemInactive}`
            }
          >
            <Users className="h-4 w-4" />
            <span>Users</span>
          </NavLink>

          <NavLink
            to="/products"
            className={({ isActive }) =>
              `${navItemBase} ${isActive ? navItemActive : navItemInactive}`
            }
          >
            <PackageSearch className="h-4 w-4" />
            <span>Products</span>
          </NavLink>

          <NavLink
            to="/orders"
            className={({ isActive }) =>
              `${navItemBase} ${isActive ? navItemActive : navItemInactive}`
            }
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Orders</span>
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `${navItemBase} ${isActive ? navItemActive : navItemInactive}`
            }
          >
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </NavLink>
        </nav>

        <div className="border-t border-slate-800 px-3 py-4">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-sm py-2.5 text-slate-200 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        <header className="h-16 border-b border-slate-800 bg-slate-950/70 backdrop-blur-xl flex items-center px-6 justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Admin Dashboard</p>
            <p className="text-sm text-slate-300">Monitor operations and manage entities</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs text-slate-400">Signed in as</p>
              <p className="text-sm font-medium text-slate-100">Admin</p>
            </div>
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-sky-400" />
          </div>
        </header>

        <main className="flex-1 bg-slate-950/95">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

