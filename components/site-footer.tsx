import Link from "next/link";

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Blog", href: "#" },
  { label: "API", href: "#" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "#" },
];

export function SiteFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="container flex flex-col gap-8 px-4 py-12 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <span className="font-display text-2xl font-extrabold tracking-tight">
            ugpicx
          </span>
          <p className="max-w-sm text-muted-foreground">
            Beautiful free images and pictures for everyone.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
