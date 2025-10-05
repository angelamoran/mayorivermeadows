import React, { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, MapPin, Home, Trees, Mail, Phone, BadgeDollarSign, Ruler, CalendarDays } from "lucide-react";

// ————————————————————————————————————————————
// Mayo River Meadows — One‑page community website
// Notes:
// • Designed to be simple, clean, and fast for a quick launch.
// • TailwindCSS utilities + shadcn/ui components.
// • Update the CONTENT object below to customize copy without touching layout.
// • Replace placeholder assets/links as you get them (lot map, docs, MLS links, etc.).
// • This is a single React component you can drop into any Vite/Next/CRA app.
// ————————————————————————————————————————————

const CONTENT = {
  brand: {
    name: "Mayo River Meadows",
    tagline: "Custom homesites along the Mayo River in Stoneville, NC",
    ctaPrimary: "Join Interest List",
    ctaSecondary: "Download Info Sheet",
  },
  highlights: [
    { icon: BadgeDollarSign, label: "$350k–$400k+ custom homes", desc: "Bring your own builder or choose one of ours." },
    { icon: Ruler, label: "28 homesites", desc: "Spacious lots with peaceful, natural surroundings." },
    { icon: Trees, label: "Outdoor lifestyle", desc: "Moments to the Mayo River & nearby trails." },
    { icon: MapPin, label: "Stoneville, NC", desc: "Small‑town charm with Triad access." },
  ],
  about: {
    heading: "Welcome to Mayo River Meadows",
    body:
      "A quiet, custom‑home community where nature is the amenity. Choose from 28 thoughtfully planned homesites. Work with our trusted builders—or bring your own—then craft a home that fits your life and budget.",
    bullets: [
      "Homes anticipated from the mid‑$300s",
      "Bring Your Own Builder (BYOB) allowed",
      "Spec homes available from community builders",
      "Protective guidelines to keep the neighborhood cohesive",
    ],
  },
  stoneville: {
    heading: "Life in Stoneville",
    body:
      "Stoneville offers small‑town ease with quick access to the Triad. Enjoy river days, local shops, and weekend drives—all without the traffic and noise.",
    callouts: [
      { title: "Outdoors", text: "Mayo River access, fishing, paddling, and nearby parks." },
      { title: "Convenience", text: "Easy drives to Greensboro, Winston‑Salem, and Martinsville." },
      { title: "Schools", text: "Rockingham County Schools with area magnet/charter options." },
    ],
  },
  lots: {
    heading: "Homesites & Timeline",
    sub: "28 total homesites • Fall 2025 launch",
    notes: [
      "Initial release expected Fall 2025 (subject to change).",
      "Pricing guidance: homes typically from $350k–$400k+, depending on plan & finishes.",
      "HOA details and architectural guidelines forthcoming.",
    ],
  },
  contact: {
    heading: "Get updates & early access",
    instructions: "Join the email list and we’ll send release dates, lot info, and builder options as they’re finalized.",
    emailTo: "hello@angelamoran.com",
    phone: "(336) 555‑0123",
  },
  footer: {
    broker: "Angela Moran Real Estate",
    tagline: "Gather Your Dreams, I’ll handle the details.",
    legal: "All information is subject to change without notice. Equal Housing Opportunity.",
  },
};

export default function Website() {
  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Sticky Nav */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90 border-b">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-8 w-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-bold">MM</span>
            <div>
              <div className="font-semibold leading-tight">{CONTENT.brand.name}</div>
              <div className="text-xs text-slate-500">Stoneville, North Carolina</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#about" className="hover:opacity-70">About</a>
            <a href="#stoneville" className="hover:opacity-70">Stoneville</a>
            <a href="#lots" className="hover:opacity-70">Homesites</a>
            <a href="#contact" className="hover:opacity-70">Contact</a>
            <Button asChild className="rounded-xl">
              <a href="#contact">{CONTENT.brand.ctaPrimary}</a>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-sky-500 to-emerald-400 opacity-20" />
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              {CONTENT.brand.name}
            </h1>
            <p className="mt-4 text-lg text-slate-700 max-w-prose">
              {CONTENT.brand.tagline}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button size="lg" className="rounded-xl" asChild>
                <a href="#contact">{CONTENT.brand.ctaPrimary}</a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-xl" asChild>
                <a href="#lots">{CONTENT.brand.ctaSecondary}</a>
              </Button>
            </div>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {CONTENT.highlights.map((h, i) => (
                <Card key={i} className="rounded-2xl">
                  <CardContent className="p-4 flex items-start gap-3">
                    <h.icon className="h-5 w-5" />
                    <div>
                      <div className="font-medium text-sm">{h.label}</div>
                      <div className="text-xs text-slate-600">{h.desc}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-emerald-100 to-sky-100 border shadow-inner flex items-center justify-center">
              <div className="text-center p-8">
                <Home className="mx-auto h-12 w-12 mb-3" />
                <p className="font-semibold">Lot Map / Hero Image Placeholder</p>
                <p className="text-sm text-slate-600">Replace with a render of the community or river scene.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 md:py-24 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">{CONTENT.about.heading}</h2>
            <p className="mt-4 text-slate-700 leading-relaxed">{CONTENT.about.body}</p>
            <ul className="mt-6 space-y-3">
              {CONTENT.about.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <Card className="rounded-3xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><CalendarDays className="h-5 w-5"/>Development Snapshot</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-slate-700">
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4"/>Stoneville, NC</div>
              <div className="flex items-center gap-2"><Ruler className="h-4 w-4"/>28 total homesites</div>
              <div className="flex items-center gap-2"><BadgeDollarSign className="h-4 w-4"/>Homes from the mid‑$300s</div>
              <div className="flex items-center gap-2"><Trees className="h-4 w-4"/>Nature‑forward setting near Mayo River</div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Stoneville */}
      <section id="stoneville" className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl md:text-3xl font-bold">{CONTENT.stoneville.heading}</h2>
          <p className="mt-4 text-slate-700 leading-relaxed max-w-3xl">{CONTENT.stoneville.body}</p>
          <div className="mt-8 grid md:grid-cols-3 gap-4">
            {CONTENT.stoneville.callouts.map((c, i) => (
              <Card key={i} className="rounded-2xl">
                <CardHeader>
                  <CardTitle>{c.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-slate-700 text-sm">{c.text}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Lots */}
      <section id="lots" className="py-16 md:py-24 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4">
          <div className="md:flex md:items-end md:justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">{CONTENT.lots.heading}</h2>
              <p className="mt-1 text-sm text-slate-600">{CONTENT.lots.sub}</p>
            </div>
            <div className="mt-4 md:mt-0 flex gap-3">
              <Button asChild className="rounded-xl">
                <a href="#contact">Get on List</a>
              </Button>
              <Button variant="outline" className="rounded-xl" asChild>
                {/* Replace with your real PDF when ready */}
                <a href="#" onClick={(e) => e.preventDefault()}>Info Sheet (PDF)</a>
              </Button>
            </div>
          </div>

          <div className="mt-6 grid md:grid-cols-3 gap-4">
            {CONTENT.lots.notes.map((n, i) => (
              <Card key={i} className="rounded-2xl">
                <CardContent className="p-5 text-sm text-slate-700">{n}</CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 aspect-[16/9] rounded-3xl border bg-white shadow-inner flex items-center justify-center">
            <div className="text-center p-8">
              <MapPin className="mx-auto h-10 w-10 mb-2" />
              <p className="font-medium">Interactive Lot Map Placeholder</p>
              <p className="text-sm text-slate-600">Swap in a static image now; add interactivity later.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">{CONTENT.contact.heading}</h2>
            <p className="mt-3 text-slate-700">{CONTENT.contact.instructions}</p>
            <div className="mt-6 space-y-2 text-sm text-slate-700">
              <div className="flex items-center gap-2"><Mail className="h-4 w-4"/> <a className="underline" href={`mailto:${CONTENT.contact.emailTo}`}>{CONTENT.contact.emailTo}</a></div>
              <div className="flex items-center gap-2"><Phone className="h-4 w-4"/> {CONTENT.contact.phone}</div>
            </div>
          </div>

          <Card className="rounded-3xl">
            <CardHeader>
              <CardTitle>Quick Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.currentTarget as HTMLFormElement;
                  const data = new FormData(form);
                  const name = data.get("name");
                  const email = data.get("email");
                  const msg = data.get("message");
                  window.location.href = `mailto:${CONTENT.contact.emailTo}?subject=Mayo%20River%20Meadows%20Interest%20-%20${encodeURIComponent(
                    String(name || "")
                  )}&body=${encodeURIComponent(String(msg || ""))}%0D%0A%0D%0AFrom:%20${encodeURIComponent(
                    String(email || "")
                  )}`;
                }}
                className="space-y-3"
              >
                <Input name="name" placeholder="Your name" required className="rounded-xl" />
                <Input name="email" type="email" placeholder="Email" required className="rounded-xl" />
                <Textarea name="message" placeholder="What are you hoping to build?" rows={5} className="rounded-xl" />
                <Button type="submit" className="w-full rounded-xl">Send</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-10">
        <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-3 gap-6 items-start">
          <div>
            <div className="font-semibold">{CONTENT.footer.broker}</div>
            <div className="text-sm text-slate-600">{CONTENT.footer.tagline}</div>
          </div>
          <div className="text-sm text-slate-700">
            <div className="font-medium">Sales & Inquiries</div>
            <div className="mt-1"><a className="underline" href={`mailto:${CONTENT.contact.emailTo}`}>{CONTENT.contact.emailTo}</a></div>
            <div>{CONTENT.contact.phone}</div>
          </div>
          <div className="text-xs text-slate-500">
            <div>© {year} {CONTENT.brand.name}. All rights reserved.</div>
            <div className="mt-2">{CONTENT.footer.legal}</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
