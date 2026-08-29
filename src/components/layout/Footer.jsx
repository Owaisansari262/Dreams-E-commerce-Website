import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const socialLinks = ["Facebook", "LinkedIn", "Instagram", "YouTube"];
import Container from "../common/Container";
import { footerColumns, legalLinks } from "../../data/navigation";
import footerBgImage from "../../assets/bg/footer-smoke-bg.jfif";

// AnimatedContainer — blur/fade-up entrance for each footer column.
// `viewport={{ once: false }}` so it replays every time the footer scrolls
// back into view — whether you're scrolling down into it or back up into
// it — instead of only ever playing once per page load.
function AnimatedContainer({ delay = 0.1, children, className }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ filter: "blur(4px)", translateY: -8, opacity: 0 }}
      whileInView={{ filter: "blur(0px)", translateY: 0, opacity: 1 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ delay, duration: 0.8 }}
    >
      {children}
    </motion.div>
  );
}

export default function Footer({ noTopMargin = false }) {
  return (
    // NOTE: The footer intentionally does NOT use the site's shared
    // bg/surface/border/text/accent tokens. Those tokens now point to the
    // light theme; the footer keeps its own frozen "footer*" tokens
    // (defined in tailwind.config.js) so its look never changes when the
    // rest of the site's theme changes.
    <footer
      className={`relative w-full bg-footerBg bg-cover bg-center bg-no-repeat ${
        noTopMargin ? "" : "mt-24"
      }`}
      style={{ backgroundImage: `url(${footerBgImage})` }}
    >
      {/* Dark scrim so text stays readable regardless of how bright the
          smoke background gets in any given spot */}
      <div className="absolute inset-0 bg-black/55 pointer-events-none" aria-hidden="true" />

      <div className="relative">
      <Container className="py-14">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10">
          <AnimatedContainer className="col-span-2 lg:col-span-1">
            <p className="text-sm text-footerTextMuted leading-relaxed">
              Enterprise networking, wireless, fiber, security and communication
              equipment for businesses of every size.
            </p>
            <div className="flex items-center gap-2 mt-5">
              {socialLinks.map((name) => (
                <a
                  key={name}
                  href="#"
                  className="w-8 h-8 rounded-md bg-footerSurface3 border border-footerBorder flex items-center justify-center text-[11px] font-mono text-footerTextMuted hover:text-footerAccent hover:border-footerAccent/40 transition-colors"
                  aria-label={name}
                  title={name}
                >
                  {name[0]}
                </a>
              ))}
            </div>
          </AnimatedContainer>

          {footerColumns.map((col, index) => (
            <AnimatedContainer key={col.title} delay={0.1 + index * 0.1}>
              <div className="mb-10 md:mb-0">
                <h4 className="text-sm font-semibold text-footerText mb-4">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.to} className="text-sm text-footerTextMuted hover:text-footerAccent transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedContainer>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mt-12 pt-8 border-t border-footerBorderSubtle">
          <div className="space-y-2.5 text-sm text-footerTextMuted">
            <p className="flex items-center gap-2">
              <MapPin size={15} className="text-footerAccent shrink-0" /> Karachi, Pakistan
            </p>
            <p className="flex items-center gap-2">
              <Phone size={15} className="text-footerAccent shrink-0" /> +92 300 1234567
            </p>
            <p className="flex items-center gap-2">
              <Mail size={15} className="text-footerAccent shrink-0" /> sales@dreamsnetwork.pk
            </p>
          </div>
          <form className="flex items-start gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Subscribe for deals & product updates"
              className="flex-1 h-10 rounded-md bg-footerSurface2 border border-footerBorder px-3.5 text-sm text-footerText placeholder:text-footerTextFaint focus:border-footerAccent/60"
              required
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-md font-semibold text-sm transition-all duration-200 bg-footerAccent text-footerBtnText hover:bg-footerAccentHover px-5 py-2.5 shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
      </Container>

      <div className="border-t border-footerBorder">
        <Container className="py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-footerTextFaint">
            © {new Date().getFullYear()} Dreams Network &amp; Technology. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            {legalLinks.map((link) => (
              <Link key={link.label} to={link.to} className="text-xs text-footerTextFaint hover:text-footerAccent transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </Container>
      </div>
      </div>
    </footer>
  );
}