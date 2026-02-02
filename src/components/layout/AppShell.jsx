import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import MobileNav from './MobileNav';
import { useTheme } from '../../hooks/useTheme';

export default function AppShell() {
  const { dark, toggle } = useTheme();

  return (
    <div className="flex min-h-screen">
      <Sidebar dark={dark} onToggleTheme={toggle} />
      <main className="flex-1 pb-20 md:pb-0">
        <div className="max-w-3xl mx-auto px-4 py-6 md:py-8">
          <Outlet />
        </div>
      </main>
      <MobileNav dark={dark} onToggleTheme={toggle} />
    </div>
  );
}
