import Image from "next/image";

const services = [
  "AI Video Ads",
  "Virtual Model Campaigns",
  "Meta Advertising",
  "SEO",
] as const;

const companyLinks = [
  {
    label: "About",
    href: "#about",
  },
  {
    label: "Our Process",
    href: "#process",
  },
  {
    label: "Our Work",
    href: "#work",
  },
] as const;

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/azscaledigital?igsh=cmhramQ2azlnMHM5",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1DSfeCMX2W/?mibextid=wwXIfr",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/923321953849",
  },
] as const;

export function Footer() {
  return (
    <footer className="bg-[var(--az-navy)] text-white">
      <div className="az-container py-16 sm:py-20 lg:py-24">
        {/* Main footer */}
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12">
          {/* Brand */}
          <div>
            <a
              href="#"
              aria-label="AZ SCALE Digital AI Studio home"
              className="inline-flex"
            >
              <Image
                src="/brand/logo.png"
                alt="AZ SCALE Digital AI Studio"
                width={180}
                height={60}
                className="h-auto w-[150px] object-contain"
              />
            </a>

            <p className="mt-7 max-w-sm text-sm leading-7 text-white/55">
              Creating AI-powered video ads and virtual model campaigns
              that help businesses capture attention, build trust, and
              drive growth.
            </p>

            <p className="mt-5 text-sm font-semibold text-white/75">
              AI Creative • Meta Ads • SEO
            </p>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-[10px] font-bold tracking-[0.16em] text-[var(--az-yellow)]">
              SERVICES
            </h2>

            <ul className="mt-6 space-y-4">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-sm text-white/60">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h2 className="text-[10px] font-bold tracking-[0.16em] text-[var(--az-yellow)]">
              COMPANY
            </h2>

            <ul className="mt-6 space-y-4">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 transition-colors duration-300 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h2 className="text-[10px] font-bold tracking-[0.16em] text-[var(--az-yellow)]">
              CONNECT
            </h2>

            <ul className="mt-6 space-y-4">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/60 transition-colors duration-300 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="tel:+923321953849"
              className="mt-6 inline-block text-sm font-semibold text-white transition-colors duration-300 hover:text-[var(--az-yellow)]"
            >
              +92 332 1953849
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 border-t border-white/10 pt-7 lg:mt-24">
          <div className="flex flex-col gap-4 text-[10px] font-semibold tracking-[0.08em] text-white/35 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} AZ SCALE DIGITAL AI STUDIO.
              ALL RIGHTS RESERVED.
            </p>

            <p>
              AI CREATIVE • DIGITAL MARKETING • PERFORMANCE
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}