import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import ShopFilters from "../components/ShopFilters.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { featuredProducts } from "../modules/mockProducts.js";

const Shop = () => {
  return (
    <div className="bg-slate-50">
      <Navbar />
      <section className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="text-2xl font-semibold text-ink">Shop All Products</h1>
        <p className="mt-1 text-sm text-slate-500">Showing 8 of 8 products</p>
        <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
          <ShopFilters />
          <div>
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span>{featuredProducts.length} products found</span>
              <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs">
                <option>Most Popular</option>
                <option>Newest</option>
                <option>Price Low to High</option>
              </select>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Shop;
