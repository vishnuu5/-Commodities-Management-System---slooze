import { Search, Bell, Grid, Moon, Sun, ChevronDown } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("[v0] Searching for:", e.target.search.value);
  };

  return (
    <header className="h-20 bg-card border-b border-border flex items-center justify-between px-8 sticky top-0 z-10 transition-colors">
      <form onSubmit={handleSearch} className="flex-1 max-w-2xl relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          name="search"
          type="text"
          placeholder="Search..."
          className="w-full bg-muted border-none rounded-xl py-2.5 pl-12 pr-4 text-sm text-foreground focus:ring-2 focus:ring-[#7c3aed] transition-all"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#2563eb] text-white px-5 py-1.5 rounded-lg text-xs font-semibold shadow-md shadow-blue-500/20 hover:bg-blue-700 transition-all"
        >
          Search
        </button>
      </form>

      <div className="flex items-center gap-6">
        <button
          onClick={toggleTheme}
          className="p-2.5 text-muted-foreground hover:bg-accent rounded-xl transition-all active:scale-95"
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? (
            <Sun className="w-5 h-5 text-yellow-500" />
          ) : (
            <Moon className="w-5 h-5 text-indigo-600" />
          )}
        </button>

        <div className="flex items-center gap-3 pr-6 border-r border-border">
          <button className="p-2 text-muted-foreground hover:bg-accent rounded-lg">
            <Grid className="w-5 h-5" />
          </button>
          <button className="p-2 text-muted-foreground hover:bg-accent rounded-lg relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-background"></span>
          </button>
        </div>

        <div className="flex items-center gap-3 relative">
          <div className="text-right">
            <div
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-1 cursor-pointer"
            >
              <span className="text-sm font-medium text-foreground">
                {user?.name || 'Admin'}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-gray-400 transition-transform ${
                  showDropdown ? "rotate-180" : ""
                }`}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              {user?.email || 'admin@example.com'}
            </p>
          </div>
          
          <div className="relative">
            <img
              src="/user-img.png"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=2563eb&color=fff`;
              }}
              className="w-10 h-10 rounded-full border-2 border-white shadow-sm cursor-pointer object-cover"
              alt="Profile"
              onClick={() => setShowDropdown(!showDropdown)}
            />
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
          </div>
          
          {showDropdown && (
            <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100 animate-in slide-in-from-top-2 z-50">
              <div className="p-4 border-b border-gray-100">
                <p className="text-sm font-medium text-gray-900">{user?.name || 'User'}</p>
                <p className="text-xs text-gray-500 truncate">{user?.email || 'user@example.com'}</p>
              </div>
              <div className="py-1">
                <a href="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                  Your Profile
                </a>
                <a href="/settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                  Settings
                </a>
              </div>
              <div className="py-1 border-t border-gray-100">
                <button
                  onClick={logout}
                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                >
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
