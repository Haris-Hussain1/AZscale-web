import { FadeIn } from "@/components/animations/FadeIn";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/azscaledigital?igsh=cmhramQ2azlnMHM5",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1DSfeCMX2W/?mibextid=wwXIfr",
  },
] as const;

export function ContactLinks() {
  return (
    <FadeIn delay={0.3}>
      <div className="mt-14 border-t border-white/15 pt-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          {/* Label */}
          <p className="text-[10px] font-bold tracking-[0.18em] text-white/65">
            FOLLOW AZ SCALE
          </p>

          {/* Social links */}
          <div className="flex flex-wrap items-center gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/35 bg-white/10 px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(0,0,0,0.10)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/15 hover:text-[var(--az-yellow)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.18)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--az-yellow)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--az-navy)]"
              >
                <span>{link.label}</span>

                <span
                  aria-hidden="true"
                  className="inline-block text-white/80 transition-all duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--az-yellow)]"
                >
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </FadeIn>
  );
}