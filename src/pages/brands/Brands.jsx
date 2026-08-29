import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Container from "../../components/common/Container";
import { brands } from "../../data/brands";

// Grandstream and MikroTik use thin wordmark logos that read visually smaller
// than the others at the same box size, so they get a size boost here.
const LARGER_LOGO_SLUGS = ["grandstream", "mikrotik"];

export default function Brands() {
  return (
    <Container className="py-10 sm:py-14">
      <div className="mb-8">
        <p className="label-eyebrow mb-2">Manufacturers</p>
        <h1 className="text-2xl sm:text-3xl font-semibold text-text tracking-tight">All Brands</h1>
        <p className="text-sm text-text-muted mt-1.5">
          Genuine equipment from {brands.length} trusted networking and telecom manufacturers.
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {brands.map((brand) => (
          <div key={brand.id} className="card p-6 flex flex-col items-center text-center gap-3">
            <div className="w-full h-24 -mx-6 px-3 flex items-center justify-center">
              <img
                src={brand.logo}
                alt={`${brand.name} logo`}
                className={`max-h-full max-w-full w-auto h-auto object-contain ${
                  LARGER_LOGO_SLUGS.includes(brand.slug) ? "scale-125" : ""
                }`}
              />
            </div>
            <p className="text-xs text-text-faint">{brand.productCount} products</p>
            <Link
              to={`/brands/${brand.slug}`}
              className="btn-secondary text-xs w-full justify-center mt-1"
            >
              View Products <ArrowRight size={13} />
            </Link>
          </div>
        ))}
      </div>
    </Container>
  );
}