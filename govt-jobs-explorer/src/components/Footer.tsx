import { Link } from "react-router-dom";
import { Briefcase, Mail, Shield } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-hero">
                <Briefcase className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  GovJobs<span className="text-accent">TS/AP</span>
                </h3>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm max-w-md mb-4">
              Your trusted source for official government job notifications from Telangana 
              and Andhra Pradesh. We verify every listing from official government sources.
            </p>
            <div className="flex items-center gap-2 text-sm text-success">
              <Shield className="h-4 w-4" />
              <span>Official Sources Only • 100% Verified</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "Browse Jobs", path: "/jobs" },
                { label: "Exam Calendar", path: "/calendar" },
                { label: "About Us", path: "/about" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Job Categories</h4>
            <ul className="space-y-2">
              {["State Govt Jobs", "Police Recruitment", "Teaching Jobs", "Central Govt", "Engineering"].map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/jobs?type=${encodeURIComponent(cat)}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} GovJobsTS/AP. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="mailto:contact@govjobstsap.in" className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1">
              <Mail className="h-4 w-4" />
              contact@govjobstsap.in
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
