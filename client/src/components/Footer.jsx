import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Waves } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="col-span-1">
            <div className="mb-4 flex items-center gap-2">
              <div className="rounded-lg bg-gradient-to-r from-cyan-500 to-teal-500 p-2">
                <Waves className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-semibold text-white">AquaStore</span>
            </div>
            <p className="text-sm text-gray-400">
              Your trusted source for premium aquarium accessories and supplies since 2020.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="transition-colors hover:text-cyan-400">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="transition-colors hover:text-cyan-400">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-cyan-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-cyan-400">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Customer Service</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/shipping" className="transition-colors hover:text-cyan-400">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link to="/returns" className="transition-colors hover:text-cyan-400">
                  Returns
                </Link>
              </li>
              <li>
                <Link to="/faq" className="transition-colors hover:text-cyan-400">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/terms" className="transition-colors hover:text-cyan-400">
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Contact Us</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>support@aquastore.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>123 Ocean Ave, Miami, FL</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between border-t border-gray-800 pt-8 md:flex-row">
          <p className="text-sm text-gray-400">(c) 2026 AquaStore. All rights reserved.</p>
          <div className="mt-4 flex gap-4 md:mt-0">
            <a href="#" className="transition-colors hover:text-cyan-400">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="#" className="transition-colors hover:text-cyan-400">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="#" className="transition-colors hover:text-cyan-400">
              <Twitter className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
