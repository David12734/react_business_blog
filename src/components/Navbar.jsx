import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { PenLine } from "lucide-react";
import { ClipLoader } from "react-spinners";

export default function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [pendingPath, setPendingPath] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setPendingPath("");
  }, [location.pathname]);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/blog", label: "Blog" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-sm" : "bg-white"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-blue-600 font-bold text-xl">
          <PenLine size={22} strokeWidth={2} />
          <span>BusinessBlog</span>
        </Link>

        <div className="flex items-center gap-2">
          {navLinks.map(({ path, label }) => {
            const isActive = location.pathname === path;
            const isPending = pendingPath === path;
            return (
              <Link
                key={path}
                to={path}
                onClick={() => {
                  if (location.pathname !== path) {
                    setPendingPath(path);
                  }
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <span className="flex items-center gap-2">
                  {label}
                  {isPending && (
                    <ClipLoader
                      color={isActive ? "#ffffff" : "#2563eb"}
                      loading={true}
                      size={14}
                    />
                  )}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
