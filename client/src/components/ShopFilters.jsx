import { brands } from "../modules/mockProducts.js";

const ShopFilters = () => {
  return (
    <aside className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5">
      <div>
        <h3 className="text-sm font-semibold text-ink">Filters</h3>
        <div className="mt-4 space-y-3 text-sm">
          <p className="font-semibold text-slate-600">Category</p>
          <div className="space-y-2 text-slate-600">
            {[
              "All Categories",
              "Fish Tanks",
              "Filters",
              "Lights",
              "Decorations",
              "Food",
              "Accessories"
            ].map((item) => (
              <label key={item} className="flex items-center gap-2">
                <input type="radio" name="category" />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-600">Price Range</p>
        <div className="mt-3">
          <input className="w-full" type="range" min="0" max="99999" />
          <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
            <span>$0</span>
            <span>$99999</span>
          </div>
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-600">Brand</p>
        <div className="mt-3 space-y-2 text-slate-600">
          {brands.map((brand) => (
            <label key={brand} className="flex items-center gap-2">
              <input type="radio" name="brand" />
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>
      <button className="w-full rounded-xl bg-slate-100 py-2 text-sm font-semibold text-slate-600">
        Reset Filters
      </button>
    </aside>
  );
};

export default ShopFilters;
