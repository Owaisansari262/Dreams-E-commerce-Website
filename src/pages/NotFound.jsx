import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Container from "../components/common/Container";

export default function NotFound() {
  return (
    <Container className="py-24 sm:py-32 flex flex-col items-center text-center">
      <p className="font-mono text-6xl font-semibold text-accent mb-4">404</p>
      <h1 className="text-2xl font-semibold text-text mb-3">Page not found</h1>
      <p className="text-text-muted text-sm max-w-md mb-8">
        The page you're looking for doesn't exist or has moved.
      </p>
      <Link to="/" className="btn-primary">
        <ArrowLeft size={16} /> Back to Home
      </Link>
    </Container>
  );
}
