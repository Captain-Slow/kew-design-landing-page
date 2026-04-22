import Link from "next/link";

const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-dark-brown text-white/70">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-14">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <Link
              href="/"
              className="font-display font-black text-xl tracking-[0.12em] text-white uppercase"
            >
              KEW.DESIGN
            </Link>
            <p className="font-sans text-[11px] tracking-[0.15em] text-white/40 uppercase">
              Interior Design Studio
            </p>
          </div>

          {/* Nav links */}
          <ul className="flex flex-wrap gap-x-10 gap-y-3">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-sans text-[11px] tracking-[0.15em] text-white/50 hover:text-white transition-colors uppercase"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Contact info */}
          <div className="flex flex-col gap-2 text-right">
            <a
              href="mailto:hello@kewdesign.co.uk"
              className="font-sans text-[12px] text-white/50 hover:text-white transition-colors tracking-wide"
            >
              hello@kewdesign.co.uk
            </a>
            <span className="font-sans text-[12px] text-white/40 tracking-wide">
              London, United Kingdom
            </span>
          </div>
        </div>

        {/* Divider + copyright */}
        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-sans text-[11px] text-white/30 tracking-wide">
            © {new Date().getFullYear()} Kew Design. All rights reserved.
          </p>
          <p className="font-sans text-[11px] text-white/20 tracking-wide">
            Interior Design · Turnkey Renovation · Consultancy
          </p>
        </div>
      </div>
    </footer>
  );
}
