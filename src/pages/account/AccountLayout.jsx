import { Outlet, Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Container from "../../components/common/Container";
import AccountSidebar from "../../components/account/AccountSidebar";

export default function AccountLayout() {
  return (
    <Container className="py-8 sm:py-10">
      <nav className="flex items-center gap-1.5 text-xs text-text-faint mb-6">
        <Link to="/" className="hover:text-accent">Home</Link>
        <ChevronRight size={12} />
        <span className="text-text-muted">My Account</span>
      </nav>
      <div className="grid lg:grid-cols-[260px_1fr] gap-8">
        <AccountSidebar />
        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
    </Container>
  );
}
