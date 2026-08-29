import Container from "../common/Container";

export default function Newsletter() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="card p-8 sm:p-12 text-center max-w-2xl mx-auto">
          <p className="label-eyebrow mb-3">Stay Updated</p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-text tracking-tight mb-3">
            Deals, new arrivals & buying guides
          </h2>
          <p className="text-text-muted text-sm mb-6">
            One email a week. No spam — unsubscribe anytime.
          </p>
          <form
            className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="you@company.com"
              required
              className="w-full h-11 rounded-md bg-surface-2 border border-border px-4 text-sm text-text placeholder:text-text-faint focus:border-accent/60"
            />
            <button type="submit" className="btn-primary w-full sm:w-auto shrink-0">
              Subscribe
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}
