import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();

  const navLinks = [
    "News","Nusaraya","Tekno","Otomotif","Bola","Tren",
    "Lestari","Health","Money","Properti","Edukasi","Travel"
  ];

  const getPath = (item) => {
    if (item === "News") return "/";
    if (item === "Nusaraya") return "/nusaraya";
    if (item === "Tekno") return "/tekno";
    if (item === "Otomotif") return "/otomotif";
    if (item === "Bola") return "/bola";
    if (item === "Tren") return "/tren";
    if (item === "Lestari") return "/lestari";
    if (item === "Health") return "/health";
    if (item === "Money") return "/money";
    if (item === "Properti") return "/properti";
    if (item === "Edukasi") return "/edukasi";
    if (item === "Travel") return "/travel";
    return "/";
  };

  return (
    <footer className="bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 w-full mt-12 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
          {/* Logo dan Brand */}
          <div className="flex flex-col items-center md:items-start">
            <img 
              src="https://winnicode.com/mazer/images/nav-banner-logo.png" 
              alt="Winni Code Logo" 
              className="h-10 object-contain mb-3" 
            />
            <p className="text-xs text-gray-500 dark:text-gray-500 text-center md:text-left">
              Portal berita terpercaya untuk informasi terkini
            </p>
          </div>

          {/* Navigasi Kategori */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-xs font-semibold text-gray-900 dark:text-gray-200 mb-2 uppercase tracking-wide">
              Kategori
            </h4>
            <nav className="flex flex-wrap justify-center md:justify-start gap-2">
              {navLinks.slice(0, 6).map((item) => (
                <button
                  key={item}
                  type="button"
                  className="text-xs text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 px-1"
                  onClick={() => navigate(getPath(item))}
                  tabIndex={0}
                >
                  {item}
                </button>
              ))}
            </nav>
            <nav className="flex flex-wrap justify-center md:justify-start gap-2 mt-1">
              {navLinks.slice(6).map((item) => (
                <button
                  key={item}
                  type="button"
                  className="text-xs text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 px-1"
                  onClick={() => navigate(getPath(item))}
                  tabIndex={0}
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>

          {/* Sosial Media dan Link */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-xs font-semibold text-gray-900 dark:text-gray-200 mb-2 uppercase tracking-wide">
              Ikuti Kami
            </h4>
            <div className="flex items-center gap-3 mb-3">
              {[
                { name: "X (Twitter)", icon: "fab fa-x-twitter", href: "#" },
                { name: "Facebook", icon: "fab fa-facebook", href: "#" },
                { name: "Instagram", icon: "fab fa-instagram", href: "#" },
                { name: "TikTok", icon: "fab fa-tiktok", href: "#" },
                { name: "LinkedIn", icon: "fab fa-linkedin", href: "#" },
                { name: "YouTube", icon: "fab fa-youtube", href: "#" },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="text-gray-500 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200 text-base"
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
            <div className="flex flex-wrap justify-center md:justify-start gap-x-3 gap-y-1 text-xs">
              {["About Us", "Privacy Policy", "Terms of Use", "Contact"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-gray-500 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-xs text-gray-500 dark:text-gray-500 pt-4 border-t border-gray-200 dark:border-gray-800">
          <p>
            © 2025 Winni Code. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}