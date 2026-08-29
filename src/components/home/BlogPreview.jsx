import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

const articles = [
  { title: "Managed vs Unmanaged Switches — Which Do You Need?", tag: "Buying Guide", slug: "managed-vs-unmanaged-switch" },
  { title: "WiFi 6 vs WiFi 7: Is It Worth Upgrading in 2026?", tag: "Comparison", slug: "wifi-6-vs-wifi-7" },
  { title: "How Many Access Points Does Your Office Actually Need?", tag: "Networking Tutorial", slug: "how-many-access-points" },
];

export default function BlogPreview() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Knowledge Center"
          title="Guides & Comparisons"
          subtitle="Practical, vendor-neutral advice for planning and buying networking equipment."
          action={{ label: "Visit the blog", to: "/resources/blog" }}
        />
        <div className="grid sm:grid-cols-3 gap-5">
          {articles.map((a) => (
            <Link
              key={a.slug}
              to={`/resources/blog/${a.slug}`}
              className="card p-5 flex flex-col justify-between hover:border-accent/40 transition-colors group"
            >
              <div>
                <span className="badge-muted mb-3">{a.tag}</span>
                <h3 className="text-sm font-medium text-text leading-snug group-hover:text-accent transition-colors">
                  {a.title}
                </h3>
              </div>
              <span className="flex items-center gap-1 text-xs text-text-faint mt-4">
                Read more <ArrowUpRight size={13} />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
