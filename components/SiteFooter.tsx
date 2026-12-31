import { WORKSHOP } from "@/lib/workshop";

const LINKS = [
  { href: "#reduce", label: "Reduce" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#audience", label: "Who it is for" },
  { href: "#workshop", label: "Workshop" },
  { href: "#register", label: "Register" },
] as const;

export default function SiteFooter() {
  return (
    <footer id="contact" className="cine-footer scroll-mt-0">
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.3fr_0.8fr_1fr]">
        <div>
          <p className="font-heading text-xl font-semibold">{WORKSHOP.name}</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted">
            Helping people understand carbon markets and act on climate change.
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
        <div className="container-site py-5">
          <p className="text-xs text-muted">
            © 2026 {WORKSHOP.name}. All rights reserved.
          </p>
          <p className="cine-credits mt-3 text-xs leading-5 text-muted">
            Odisha photographs, resized for this site: Deomali hills by BubunTalk,{" "}
            <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
            ; Deomali hilltop view by Shubsclicks,{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
            ; Deomali ridges by Akashpandey91,{" "}
            <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>
            ; Gudguda forest by Mousumi Choudhury, Simlipal forest by Toni Wöhrl,
            Palpala river by Byomakesh07, Bhitarkanika mangroves by Smitha G S, and
            Bhubaneswar solar panels by Saswat222, each CC BY-SA; Baitarani hydro
            project by the Government of Odisha, CC BY 4.0. Sources are on{" "}
            <a href="https://commons.wikimedia.org/">Wikimedia Commons</a>.
          </p>
        </div>
      </div>
    </footer>
  );
}
