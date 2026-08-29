import { Link } from "react-router-dom";
import { Construction, ArrowLeft } from "lucide-react";
import Container from "../components/common/Container";

export default function ComingSoon({ title = "This page", phase = "an upcoming phase" }) {
  return (
    <Container className="py-24 sm:py-32 flex flex-col items-center text-center">
      <div className="w-14 h-14 rounded-full bg-accent-dim flex items-center justify-center text-accent mb-6">
        <Construction size={24} />
      </div>
      <p className="label-eyebrow mb-3">Under Construction</p>
      <h1 className="text-2xl sm:text-3xl font-semibold text-text tracking-tight mb-3">{title}</h1>
      <p className="text-text-muted text-sm max-w-md mb-8">
        This section is planned for {phase} of the build. The layout, navigation
        and cart already route here correctly — the full experience is next.
      </p>
      <Link to="/" className="btn-secondary">
        <ArrowLeft size={16} /> Back to Home
      </Link>
    </Container>
  );
}
