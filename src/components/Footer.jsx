import { Facebook, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-auto bg-card border-t border-border p-12 lg:p-20 transition-colors">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold">O</span>
            </div>
            <span className="text-2xl font-bold text-foreground">Opion</span>
          </div>
          <p className="text-muted-foreground max-w-sm leading-relaxed">
            Ease of shopping is our main focus. With powerful search features
            and customizable filters, you can easily find the products you are
            looking for.
          </p>
          <div className="flex gap-4">
            {[Facebook, Instagram, Linkedin].map((Icon, idx) => (
              <button
                key={idx}
                className="w-12 h-12 bg-muted rounded-full flex items-center justify-center text-muted-foreground hover:text-blue-600 transition-colors"
              >
                <Icon className="w-5 h-5" />
              </button>
            ))}
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-foreground">
              Subscribe to Newsletter
            </h4>

            <div className="relative max-w-sm">
              <input
                type="email"
                placeholder="Enter Your Email Here"
                className="w-full bg-background border border-input rounded-xl py-4 px-6 text-sm text-foreground focus:ring-2 focus:ring-primary focus:outline-none placeholder:text-muted-foreground"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-12">
          <div className="space-y-4">
            <h4 className="font-bold dark:text-white">Get Started</h4>
            <ul className="space-y-3 text-gray-500 dark:text-zinc-500 text-sm">
              <li>Service</li>
              <li>Contact Us</li>
              <li>Affiliate Program</li>
              <li>About Us</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold dark:text-white">Get Started</h4>
            <ul className="space-y-3 text-gray-500 dark:text-zinc-500 text-sm">
              <li>Dashboard</li>
              <li>Platform</li>
              <li>Workout Libary</li>
              <li>App Design</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold dark:text-white">Get Started</h4>
            <ul className="space-y-3 text-gray-500 dark:text-zinc-500 text-sm">
              <li>About Us</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-gray-100 dark:border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
        <p>2024 MaxFit</p>
        <div className="flex gap-6">
          <span>Twitter</span>
          <span>Instagram</span>
          <span>Facebook</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
