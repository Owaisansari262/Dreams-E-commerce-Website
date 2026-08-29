import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function AuthCard({ title, subtitle, children, footer }) {
  return (
    <div className="relative min-h-[calc(100vh-140px)] flex items-center justify-center px-4 py-12 overflow-hidden">
      {/* Colorful backdrop so the glass panel has something to blur against */}
      <div className="absolute inset-0 -z-10 bg-bg" />
      <div
        className="absolute -z-10 w-[520px] h-[520px] rounded-full opacity-70"
        style={{ background: "radial-gradient(circle, rgba(30,58,95,0.35), transparent 70%)", top: "-10%", left: "-8%", filter: "blur(10px)" }}
      />
      <div
        className="absolute -z-10 w-[480px] h-[480px] rounded-full opacity-70"
        style={{ background: "radial-gradient(circle, rgba(91,155,213,0.4), transparent 70%)", bottom: "-12%", right: "-6%", filter: "blur(10px)" }}
      />
      <div
        className="absolute -z-10 w-[360px] h-[360px] rounded-full opacity-50"
        style={{ background: "radial-gradient(circle, rgba(30,58,95,0.2), transparent 70%)", top: "35%", right: "18%", filter: "blur(10px)" }}
      />

      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <Link to="/"><Logo /></Link>
        </div>
        <div
          className="rounded-2xl border border-white/60 bg-white/70 backdrop-blur-2xl p-6 sm:p-8"
          style={{ boxShadow: "0 8px 32px -8px rgba(18,21,26,0.18), inset 0 1px 0 rgba(255,255,255,0.5)" }}
        >
          <h1 className="text-xl font-semibold text-text tracking-tight text-center mb-1.5">{title}</h1>
          {subtitle && <p className="text-sm text-text-muted text-center mb-6">{subtitle}</p>}
          {children}
        </div>
        {footer && <div className="text-center mt-5 text-sm text-text-muted">{footer}</div>}
      </div>
    </div>
  );
}
