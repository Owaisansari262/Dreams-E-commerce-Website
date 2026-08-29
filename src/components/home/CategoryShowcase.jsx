import { Link } from "react-router-dom";
import { Router, Network, Wifi, ShieldCheck, RadioTower, Cable, Phone, Camera, Plug } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import { shopByCategory } from "../../data/categories";

const iconMap = { Router, Network, Wifi, ShieldCheck, RadioTower, Cable, Phone, Camera, Plug };

export default function CategoryShowcase() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Browse"
          title="Shop by Category"
          subtitle="From core infrastructure to accessories — find exactly what your deployment needs."
          action={{ label: "View all categories", to: "/products" }}
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {shopByCategory.map((cat) => {
            const Icon = iconMap[cat.icon] ?? Router;
            return (
              <Link
                key={cat.id}
                to={`/categories/${cat.slug}`}
                className="card p-5 flex flex-col items-start gap-3 hover:border-accent/40 hover:-translate-y-0.5 transition-all"
              >
                <div className="w-10 h-10 rounded-md bg-accent-dim flex items-center justify-center text-accent">
                  <Icon size={19} />
                </div>
                <div>
                  <p className="text-sm font-medium text-text">{cat.name}</p>
                  <p className="text-xs text-text-faint mt-0.5">{cat.productCount} products</p>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
