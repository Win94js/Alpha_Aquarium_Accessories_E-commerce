import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import CategoryCard from "../components/CategoryCard.jsx";
import ProductCard from "../components/ProductCard.jsx";
import PromoBanner from "../components/PromoBanner.jsx";
import FeatureRow from "../components/FeatureRow.jsx";
import { categories, featuredProducts } from "../modules/mockProducts.js";

const Home = () => {
  return (
    <div className="bg-white">
      <Navbar />
      <section className="bg-teal-600 text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <h1 className="text-3xl font-semibold md:text-4xl">Transform Your Aquarium</h1>
            <p className="text-sm text-white/80">
              Premium aquarium accessories for the perfect aquatic environment.
            </p>
            <div className="flex gap-3">
              <input
                className="h-10 rounded-lg bg-white/95 px-3 text-sm text-slate-600"
                placeholder="Search"
              />
              <button className="rounded-lg border border-white/70 px-4 text-sm font-semibold">Learn More</button>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl bg-white">
            <img
              className="h-full w-full object-cover"
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80"
              alt="Aquarium workspace"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-ink">Shop by Category</h2>
          <p className="mt-2 text-sm text-slate-500">Find everything you need for your aquarium</p>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {categories.map((item) => (
            <CategoryCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-10">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-ink">Featured Products</h3>
            <p className="text-xs text-slate-500">Our most popular items</p>
          </div>
          <button className="rounded-lg border border-teal-600 px-4 py-2 text-xs font-semibold text-teal-600">
            View All
          </button>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <PromoBanner />
      <FeatureRow />
      <Footer />
    </div>
  );
};

export default Home;
