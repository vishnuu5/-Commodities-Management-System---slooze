import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { 
  Home, 
  ShoppingBag, 
  BarChart2, 
  CreditCard, 
  Settings, 
  HelpCircle, 
  ChevronDown 
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
  const { theme } = useTheme();
  const { user } = useAuth();
  const location = useLocation();
  const [expandedMenus, setExpandedMenus] = useState({
    store: true,
    analytic: false,
    finances: false,
    account: false,
    help: false
  });

  const toggleMenu = (menu) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menu]: !prev[menu]
    }));
  };

  const menuItems = [
    {
      title: "Home",
      icon: Home,
      path: "/",
      submenu: []
    },
    {
      title: "Dashboard",
      icon: BarChart2,
      path: "/dashboard",
      submenu: []
    },
    {
      title: "Store",
      icon: ShoppingBag,
      path: "#",
      submenu: [
        { name: "Product", path: "/products" },
        { name: "Add Product", path: "/add-product" }
      ]
    },
    {
      title: "Analytic",
      icon: BarChart2,
      path: "#",
      submenu: [
        { name: "Traffic", path: "/analytics/traffic" },
        { name: "Earning", path: "/analytics/earning" }
      ]
    },
    {
      title: "Finances",
      icon: CreditCard,
      path: "#",
      submenu: [
        { name: "Payment", path: "/finances/payment" },
        { name: "Payout", path: "/finances/payout" }
      ]
    },
    {
      title: "Account Setting",
      icon: Settings,
      path: "#",
      submenu: [
        { name: "Profile", path: "/account/profile" },
        { name: "Security", path: "/account/security" }
      ]
    },
    {
      title: "Help And Support",
      icon: HelpCircle,
      path: "#",
      submenu: [
        { name: "Help Center", path: "/help" },
        { name: "Contact Us", path: "/contact" }
      ]
    }
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  const getMenuKey = (title) => {
    return title.toLowerCase().replace(/\s+/g, '').split(' ')[0];
  };

  return (
    <aside className={`w-64 h-screen sticky top-0 ${
      theme === 'dark' 
        ? 'bg-gray-900 border-r border-zinc-800' 
        : 'bg-white border-r border-gray-200'
    }`}>
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-sm">B</span>
        </div>
        <span className={`text-xl font-bold ${
          theme === 'dark' ? 'text-white' : 'text-gray-800'
        }`}>
          Bitstore
        </span>
      </div>

      <nav className="flex-1 px-4 overflow-y-auto py-4">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const menuKey = getMenuKey(item.title);
            const hasSubmenu = item.submenu && item.submenu.length > 0;
            const isExpanded = expandedMenus[menuKey];
            const isItemActive = isActive(item.path) || 
              (hasSubmenu && item.submenu.some(subItem => isActive(subItem.path)));

            return (
              <div key={item.title} className="mb-1">
                <div 
                  onClick={() => hasSubmenu ? toggleMenu(menuKey) : null}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm cursor-pointer transition-colors ${
                    isItemActive 
                      ? theme === 'dark'
                        ? 'bg-zinc-800 text-blue-400 font-medium'
                        : 'bg-blue-50 text-blue-600 font-medium'
                      : `${
                          theme === 'dark'
                            ? 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                            : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                        }`
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className={`w-5 h-5 ${
                      isItemActive
                        ? theme === 'dark' ? 'text-blue-400' : 'text-blue-500'
                        : theme === 'dark' ? 'text-zinc-400' : 'text-gray-500'
                    }`} />
                    <span>{item.title}</span>
                  </div>
                  {hasSubmenu && (
                    <ChevronDown 
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isExpanded ? 'transform rotate-180' : ''
                      } ${
                        theme === 'dark' ? 'text-zinc-400' : 'text-gray-500'
                      }`} 
                    />
                  )}
                </div>

                {hasSubmenu && isExpanded && (
                  <div className="ml-10 mt-1 space-y-1">
                    {item.submenu.map((subItem) => (
                      <NavLink
                        key={subItem.name}
                        to={subItem.path}
                        className={`block px-4 py-2 text-sm rounded-lg transition-colors ${
                          isActive(subItem.path)
                            ? theme === 'dark'
                              ? 'text-blue-400 bg-zinc-800 font-medium'
                              : 'text-blue-600 bg-blue-50 font-medium'
                            : theme === 'dark'
                              ? 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                              : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        {subItem.name}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
