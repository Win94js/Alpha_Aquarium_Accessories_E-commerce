import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, ShoppingCart, User, Menu, Waves, Heart, Package } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useEffect, useState } from "react";

export function Navbar() {
  const { getCartItemsCount } = useCart();
  const { wishlist } = useWishlist();
  const { currentUser, isAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    if (location.pathname === "/shop") {
      const query = new URLSearchParams(location.search).get("q") || "";
      setSearchQuery(query);
    } else {
      setSearchQuery("");
    }
  }, [location.pathname, location.search]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/shop");
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="rounded-lg bg-gradient-to-r from-cyan-500 to-teal-500 p-2">
              <Waves className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-semibold text-gray-900">Alpha Aquarium</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link
              to="/"
              className={`${isActive("/") ? "text-cyan-600" : "text-gray-600 hover:text-cyan-600"} transition-colors`}
            >
              Home
            </Link>
            <Link
              to="/shop"
              className={`${isActive("/shop") ? "text-cyan-600" : "text-gray-600 hover:text-cyan-600"} transition-colors`}
            >
              Shop
            </Link>
            {currentUser && (
              <Link
                to="/orders"
                className={`${isActive("/orders") ? "text-cyan-600" : "text-gray-600 hover:text-cyan-600"} transition-colors`}
              >
                Orders
              </Link>
            )}
            {isAdmin && (
              <Link
                to="/admin"
                className={`${isActive("/admin") ? "text-cyan-600" : "text-gray-600 hover:text-cyan-600"} transition-colors`}
              >
                Admin
              </Link>
            )}
          </div>

          <div className="mx-8 hidden max-w-md flex-1 md:flex">
            <form className="relative w-full" onSubmit={handleSearchSubmit}>
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="w-full rounded-lg border border-gray-300 py-2 pl-10 pr-4 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </form>
          </div>

          <div className="flex items-center gap-4">
            {currentUser && (
              <Link
                to="/orders"
                className="relative hidden text-gray-600 transition-colors hover:text-cyan-600 sm:block"
                title="Orders"
              >
                <Package className="h-5 w-5" />
              </Link>
            )}
            <Link
              to="/wishlist"
              className="relative hidden text-gray-600 transition-colors hover:text-cyan-600 sm:block"
              title="Wishlist"
            >
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-xs text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              to={currentUser ? "/profile" : "/login"}
              className="text-gray-600 transition-colors hover:text-cyan-600"
              title={currentUser ? "Profile" : "Login"}
            >
              <User className="h-5 w-5" />
            </Link>

            <Link to="/cart" className="relative text-gray-600 transition-colors hover:text-cyan-600">
              <ShoppingCart className="h-5 w-5" />
              {getCartItemsCount() > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                  {getCartItemsCount()}
                </span>
              )}
            </Link>

            <button className="text-gray-600 md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-gray-200 py-4 md:hidden">
            <div className="flex flex-col gap-4">
              <Link
                to="/"
                className={`${isActive("/") ? "text-cyan-600" : "text-gray-600"} py-2`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/shop"
                className={`${isActive("/shop") ? "text-cyan-600" : "text-gray-600"} py-2`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Shop
              </Link>
              {currentUser && (
                <Link
                  to="/orders"
                  className={`${isActive("/orders") ? "text-cyan-600" : "text-gray-600"} py-2`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Orders
                </Link>
              )}
              {isAdmin && (
                <Link
                  to="/admin"
                  className={`${isActive("/admin") ? "text-cyan-600" : "text-gray-600"} py-2`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Admin
                </Link>
              )}
              <Link
                to="/wishlist"
                className={`${isActive("/wishlist") ? "text-cyan-600" : "text-gray-600"} py-2`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Wishlist {wishlist.length > 0 ? `(${wishlist.length})` : ""}
              </Link>
              <Link
                to={currentUser ? "/profile" : "/login"}
                className={`${isActive("/profile") || isActive("/login") ? "text-cyan-600" : "text-gray-600"} py-2`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {currentUser ? `Profile (${currentUser.name})` : "Login"}
              </Link>
              <form className="relative pt-2" onSubmit={handleSearchSubmit}>
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  className="w-full rounded-lg border border-gray-300 py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </form>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
