import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { DashboardIcon, BoxIcon, PencilSquareIcon, ArrowLeftOnRectangleIcon, ChevronDownIcon, DocumentTextIcon, ChatBubbleLeftRightIcon, TicketIcon } from '../icons';
import Logo from '../Logo';
import { useAuth } from '../../context/AuthContext';

const NavItem: React.FC<{ to: string; icon: React.ReactNode; children: React.ReactNode }> = ({ to, icon, children }) => (
  <NavLink
    to={to}
    end
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-md transition-colors ${
        isActive
          ? 'bg-red-600 text-white'
          : 'text-gray-300 hover:bg-gray-700 hover:text-white'
      }`
    }
  >
    {icon}
    <span>{children}</span>
  </NavLink>
);

const AdminSidebar: React.FC = () => {
    const [isContentOpen, setIsContentOpen] = useState(true);
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

  return (
    <aside className="w-64 flex-shrink-0 bg-gray-900 border-r border-gray-700/50 flex flex-col">
      <div className="h-20 flex items-center justify-center px-4 border-b border-gray-700/50">
        <Link to="/admin">
            <Logo />
        </Link>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-4">
        <div>
            <p className="px-4 text-xs font-semibold uppercase text-gray-500 tracking-wider mb-2">Principal</p>
            <div className="space-y-1">
                <NavItem to="/admin" icon={<DashboardIcon className="w-5 h-5" />}>
                    Dashboard
                </NavItem>
                <NavItem to="/admin/products" icon={<BoxIcon className="w-5 h-5" />}>
                    Produtos
                </NavItem>
                <NavItem to="/admin/orders" icon={<DocumentTextIcon className="w-5 h-5" />}>
                    Pedidos
                </NavItem>
                <NavItem to="/admin/reviews" icon={<ChatBubbleLeftRightIcon className="w-5 h-5" />}>
                    Avaliações
                </NavItem>
                 <NavItem to="/admin/coupons" icon={<TicketIcon className="w-5 h-5" />}>
                    Cupons
                </NavItem>
            </div>
        </div>
        <div>
            <button 
                onClick={() => setIsContentOpen(!isContentOpen)}
                className="w-full flex justify-between items-center px-4 text-xs font-semibold uppercase text-gray-500 tracking-wider my-2"
            >
                <span>Conteúdo do Site</span>
                <ChevronDownIcon className={`w-4 h-4 transition-transform ${isContentOpen ? '' : '-rotate-90'}`} />
            </button>
            {isContentOpen && (
                 <div className="space-y-1">
                    <NavItem to="/admin/content/home" icon={<PencilSquareIcon className="w-5 h-5" />}>
                        Página Home
                    </NavItem>
                     <NavItem to="/admin/content/about" icon={<PencilSquareIcon className="w-5 h-5" />}>
                        Página Sobre
                    </NavItem>
                     <NavItem to="/admin/content/contact" icon={<PencilSquareIcon className="w-5 h-5" />}>
                        Página Contato
                    </NavItem>
                </div>
            )}
        </div>
      </nav>
      <div className="px-4 py-4 border-t border-gray-700/50 space-y-2">
        <Link
          to="/"
          className="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-md text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
        >
          <ArrowLeftOnRectangleIcon className="w-5 h-5 transform rotate-180" />
          <span>Voltar ao Site</span>
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-md text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
        >
          <ArrowLeftOnRectangleIcon className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;