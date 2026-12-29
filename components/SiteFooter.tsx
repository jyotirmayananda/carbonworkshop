import { WORKSHOP } from "@/lib/workshop";

const LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#reduce", label: "Reduce" },
  { href: "#audience", label: "Who it is for" },
  { href: "#workshop", label: "Workshop" },
  { href: "#register", label: "Register" },
  { href: "#contact", label: "Contact" },
] as const;

export default function SiteFooter() {
  return (
    <footer id="contact" className="cine-footer scroll-mt-0">
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.3fr_0.8fr_1fr]">
        <div>
          <p className="font-heading text-xl font-semibold">{WORKSHOP.name}</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted">
            A practical workshop that explains carbon credits, shared climate
            projects, and the steps from a first question to registration.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Navigate</p>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} className="cine-footer-link">
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Contact</p>
          <a
            href={`mailto:${WORKSHOP.email}`}
            className="cine-footer-link mt-3 inline-block text-sm"
          >
            {WORKSHOP.email}
          </a>
          {WORKSHOP.emailIsPlaceholder ? (
            <p className="mt-2 max-w-xs text-xs leading-5 text-muted">
              Placeholder email for Carbon Credit Workshop. Replace it when a
              real address is ready.
            </p>
          ) : null}
        </div>
      </div>
      <div className="border-t border-line">
        <p className="container-site py-5 text-xs text-muted">
          © 2026 {WORKSHOP.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
