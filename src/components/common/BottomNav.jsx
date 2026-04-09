import { Link, useLocation } from "react-router-dom";

const BottomNav = () => {
  const location = useLocation();

  const navItems = [
    { label: "Home", icon: "home", path: "/" },
    { label: "Menu", icon: "restaurant_menu", path: "/collection" },
    { label: "Our Story", icon: "menu_book", path: "/about" },
    { label: "Find Us", icon: "location_on", path: "/" },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full h-20 bg-site-background/90 backdrop-blur-xl flex justify-around items-center px-4 pb-safe z-50 border-t border-surface-variant/30 shadow-lg">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.label}
            to={item.path}
            className={`flex flex-col items-center justify-center group transition-all duration-300 ${
              isActive ? "text-primary" : "text-secondary hover:text-primary"
            }`}
          >
            <div className="relative">
              <span 
                className={`material-symbols-outlined transition-transform group-active:scale-90 ${
                  isActive ? "fill-current" : ""
                }`}
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {item.icon}
              </span>
            </div>
            <span className={`font-label text-[10px] uppercase font-bold tracking-wider mt-1.5`}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
};

export default BottomNav;
