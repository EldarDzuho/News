import Link from "next/link";

const footerLinks = [
  { label: "O nama", href: "/" },
  { label: "Kontakt", href: "/" },
  { label: "Politika privatnosti", href: "/" },
];

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo area */}
          <div className="text-center sm:text-left">
            <span className="text-2xl font-extrabold text-primary">
              Vijesti
            </span>
            <p className="mt-1 text-sm text-text-secondary">
              Informativni portal &middot; Sve vijesti na jednom mjestu
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Navigacija u podnožju">
            <ul className="flex flex-wrap items-center justify-center gap-6">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-base text-text-secondary hover:text-primary transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center text-sm text-text-secondary">
          &copy; {new Date().getFullYear()} Vijesti. Sva prava zadržana.
        </div>
      </div>
    </footer>
  );
}
