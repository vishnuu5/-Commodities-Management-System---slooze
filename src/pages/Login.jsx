import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { Moon, Sun, Eye, EyeOff } from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground transition-colors duration-300 relative">
      <button
        onClick={toggleTheme}
        className="absolute top-8 left-8 p-2.5 bg-muted border border-border rounded-xl text-muted-foreground hover:bg-accent transition-all z-20"
      >
        {theme === "dark" ? (
          <Sun className="w-5 h-5 text-yellow-500" />
        ) : (
          <Moon className="w-5 h-5 text-indigo-600" />
        )}
      </button>

      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 lg:p-16">
        <div className="w-full max-w-md">
          <h1 className="text-4xl font-bold mb-2 text-center text-balance">
            Welcome Back
          </h1>
          <p className="text-muted-foreground text-center mb-10">
            Sign Up For Free
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-muted-foreground text-sm mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full bg-input border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-[#7c3aed] transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-muted-foreground text-sm mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full bg-input border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-[#7c3aed] transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="terms"
                className="w-4 h-4 rounded border-border bg-input accent-[#7c3aed]"
                required
              />
              <label
                htmlFor="terms"
                className="ml-2 text-xs text-muted-foreground"
              >
                I agree to all Term, Privacy Policy and fees
              </label>
            </div>

            {error && (
              <p className="text-red-500 text-sm text-center font-medium">
                {error}
              </p>
            )}

            <button
              disabled={loading}
              className="w-full bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-purple-500/20 transition-all active:scale-[0.98] disabled:opacity-50"
            >
              {loading ? "Authenticating..." : "Get Started"}
            </button>
          </form>

          <div className="mt-8 text-center space-y-4">
            <div className="flex items-center gap-4 text-gray-400 dark:text-zinc-600 text-xs font-medium uppercase tracking-wider">
              <div className="h-px flex-1 bg-zinc-100 dark:bg-zinc-800"></div>
              OR
              <div className="h-px flex-1 bg-zinc-100 dark:bg-zinc-800"></div>
            </div>

            <button className="w-full border bg-white text-gray-900 border-zinc-200 dark:bg-gray-400 dark:border-zinc-800 dark:text-white py-3 rounded-xl flex items-center justify-center gap-3 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors font-medium">
              <img
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                className="w-5 h-5"
                alt="Google"
              />
              Sign in with Google
            </button>
            <button className="w-full border bg-white text-gray-900 border-zinc-200 dark:bg-gray-400 dark:border-zinc-800 dark:text-white py-3 rounded-xl flex items-center justify-center gap-3 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors font-medium">
              <img
                src="https://upload.wikimedia.org/wikipedia/en/0/04/Facebook_f_logo_%282021%29.svg"
                className="w-5 h-5"
                alt="Facebook"
              />
              Sign in with Facebook
            </button>
          </div>

          <p className="mt-8 text-center text-gray-500 dark:text-zinc-400 text-sm">
            Already have an account?{" "}
            <span className="text-[#7c3aed] font-semibold cursor-pointer hover:underline">
              Login
            </span>
          </p>
          <div className="mt-4 p-4 bg-zinc-50 dark:bg-cyan-50 rounded-xl text-xs text-black dark:text-zinc-500 border border-zinc-200 dark:border-zinc-800 leading-relaxed">
            <p className="font-bold mb-1 uppercase tracking-tight">
              Development Credentials
            </p>
            <p>Manager: manager@slooze.com / manager#1234</p>
            <p>Store Keeper: keeper@slooze.com / keeper#1234</p>
          </div>
        </div>
      </div>

      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
        <img
          src={theme === "dark" ? "/login-dark.jpg" : "/login-white.jpg"}
          className="w-full h-full object-cover"
          alt="Login Visual"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              theme === "dark"
                ? "https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2029&auto=format&fit=crop"
                : "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop";
          }}
        />
        <div className="absolute inset-0 bg-linear-to-tr from-[#7c3aed]/20 to-transparent pointer-events-none"></div>
      </div>
    </div>
  );
};

export default Login;
