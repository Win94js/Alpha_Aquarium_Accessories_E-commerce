import ProductCard from "./ProductCard.jsx";
import SectionHeader from "./SectionHeader.jsx";
import { featuredProducts } from "../modules/mockProducts.js";

const ProductGrid = () => {
  return (
    <section id="featured" className="mx-auto mt-14 max-w-6xl">
      <SectionHeader
        eyebrow="Featured picks"
        title="Accessories that keep your tank balanced"
        subtitle="Handpicked essentials for crystal-clear water and vibrant aquatic life."
      />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
