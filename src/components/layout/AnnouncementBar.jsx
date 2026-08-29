import { Link } from "react-router-dom";

export default function AnnouncementBar() {
  return (
    <div className="bg-footerBg border-b border-footerBorder text-xs">
      <div className="container-page flex items-center justify-between h-9">
        <p className="text-footerTextMuted truncate">
          Free delivery on orders above{" "}
          <span className="text-footerText font-medium">Rs. 50,000</span> across Pakistan
        </p>
        <div className="hidden sm:flex items-center gap-4 shrink-0">
          <Link to="/business/request-quote" className="text-footerTextMuted hover:text-footerAccent transition-colors">
            Request a Quote
          </Link>
          <Link to="/business/become-partner" className="text-footerTextMuted hover:text-footerAccent transition-colors">
            Become a Partner
          </Link>
          <Link to="/support" className="text-footerTextMuted hover:text-footerAccent transition-colors">
            Track Order
          </Link>
        </div>
      </div>
    </div>
  );
}