import { Redacted } from "./Desk";
import ProductCard, { IdeaCard } from "./ProductCard";
import { products } from "@/lib/site";

// Product cards plus filler cards ("Experiment 004", "What should we build
// next?") — only as many fillers as it takes to end on a full row of 3.
const fillers = [<Redacted key="experiment" still />, <IdeaCard key="idea" />];

export default function ProductGrid() {
  const gap = (3 - (products.length % 3)) % 3;
  return (
    <div className="grid3">
      {products.map((p) => (
        <ProductCard key={p.slug} p={p} />
      ))}
      {fillers.slice(0, gap)}
    </div>
  );
}
