import type { LoopProduct } from "../types/loop";
import { LoopCard } from "./LoopCard";

export function RelatedLoops({ products }: { products: LoopProduct[] }) {
  if (products.length === 0) return null;

  return (
    <section className="featured-section featured-loops">
      <div className="site-container">
        <div className="featured-section__heading">
          <div>
            <p className="eyebrow">More from the collection</p>
            <h2 className="text-section-heading">Explore More Sounds.</h2>
          </div>
        </div>
        <div className="loop-grid">
          {products.map((product) => <LoopCard key={product.id} product={product} />)}
        </div>
      </div>
    </section>
  );
}
