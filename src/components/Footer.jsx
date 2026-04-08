import { Link } from "react-router-dom";
import { PenLine, MapPin, Phone, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-gray-900 text-gray-400 pt-14 pb-6">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-gray-800">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 text-white font-bold text-lg mb-3">
              <PenLine size={20} strokeWidth={2} />
              <span>BusinessBlog</span>
            </Link>
            <p className="text-sm leading-relaxed">
              Your premier source for business insights, industry trends, and corporate innovation
              stories. Stay ahead with expert analysis and in-depth reporting.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-blue-400 font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {["Home", "Blog", "Contact", "Privacy Policy", "Terms of Service"].map((item) => (
                <li key={item}>
                  <Link
                    to={
                      item === "Home"
                        ? "/"
                        : item === "Blog"
                          ? "/blog"
                          : item === "Contact"
                            ? "/contact"
                            : "#"
                    }
                    className="hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-blue-400 font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={15} className="text-red-400 mt-0.5 shrink-0" />
                <span>
                  123 Business Ave
                  <br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-green-400 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={15} className="text-gray-400 shrink-0" />
                <span>hello@businessblog.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-between pt-5 text-xs text-gray-600">
          <span>&copy; 2026 BusinessBlog. All rights reserved.</span>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            Back to top
            <span className="w-7 h-7 rounded-full border border-gray-700 flex items-center justify-center hover:border-gray-500 transition-colors">
              <ArrowUp size={13} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
