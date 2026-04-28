import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import { ProductCard } from "../components/ProductCard.jsx";
import { useData } from "../context/DataContext.jsx";

export function ShopPage() {
  const { products, categories } = useData();
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const searchParam = searchParams.get("q") || "";

  const [selectedCategory, setSelectedCategory] = useState(categoryParam || "All");
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [sortBy, setSortBy] = useState("popular");
  const [showFilters, setShowFilters] = useState(false);

  const brands = ["All", ...Array.from(new Set(products.map((p) => p.brand)))];

  useEffect(() => {
    setSelectedCategory(categoryParam || "All");
  }, [categoryParam]);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];
    const query = searchParam.trim().toLowerCase();

    if (selectedCategory !== "All") {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    filtered = filtered.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    if (selectedBrand !== "All") {
      filtered = filtered.filter((p) => p.brand === selectedBrand);
    }

    if (query) {
      filtered = filtered.filter((product) => {
        const text = `${product.name} ${product.description} ${product.category} ${product.brand}`.toLowerCase();
        return text.includes(query);
      });
    }

    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        filtered.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
        break;
      default:
        filtered.sort((a, b) => b.reviews - a.reviews);
    }

    return filtered;
  }, [selectedCategory, priceRange, selectedBrand, sortBy, products, searchParam]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-gray-900">Shop All Products</h1>
          <p className="text-gray-600">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>

        <div className="mb-4 lg:hidden">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          <aside className={`lg:col-span-1 lg:block ${showFilters ? "block" : "hidden"}`}>
            <div className="sticky top-20 rounded-lg border border-gray-200 bg-white p-6">
              <h2 className="mb-4 font-semibold text-gray-900">Filters</h2>

              <div className="mb-6">
                <h3 className="mb-3 text-sm font-medium text-gray-900">Category</h3>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="category"
                      value="All"
                      checked={selectedCategory === "All"}
                      onChange={(event) => setSelectedCategory(event.target.value)}
                      className="h-4 w-4 text-cyan-600"
                    />
                    <span className="ml-2 text-sm text-gray-700">All Categories</span>
                  </label>
                  {categories.map((cat) => (
                    <label key={cat.id} className="flex items-center">
                      <input
                        type="radio"
                        name="category"
                        value={cat.name}
                        checked={selectedCategory === cat.name}
                        onChange={(event) => setSelectedCategory(event.target.value)}
                        className="h-4 w-4 text-cyan-600"
                      />
                      <span className="ml-2 text-sm text-gray-700">{cat.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="mb-3 text-sm font-medium text-gray-900">Price Range</h3>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="99999"
                    value={priceRange[1]}
                    onChange={(event) => setPriceRange([0, Number(event.target.value)])}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="mb-3 text-sm font-medium text-gray-900">Brand</h3>
                <div className="space-y-2">
                  {brands.map((brand) => (
                    <label key={brand} className="flex items-center">
                      <input
                        type="radio"
                        name="brand"
                        value={brand}
                        checked={selectedBrand === brand}
                        onChange={(event) => setSelectedBrand(event.target.value)}
                        className="h-4 w-4 text-cyan-600"
                      />
                      <span className="ml-2 text-sm text-gray-700">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setPriceRange([0, 500]);
                  setSelectedBrand("All");
                }}
                className="w-full rounded-lg bg-gray-100 py-2 text-gray-700 transition-colors hover:bg-gray-200"
              >
                Reset Filters
              </button>
            </div>
          </aside>

          <div className="lg:col-span-3">
            <div className="mb-6 flex items-center justify-between">
              <div className="text-sm text-gray-600">{filteredProducts.length} products found</div>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                <option value="popular">Most Popular</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="py-12 text-center">
                <p className="text-gray-500">No products found matching your filters.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
