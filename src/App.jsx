import React from "react";

// NOTE: This is a single-file React app designed to be dropped into any React starter
// (or used directly in this preview). It uses Tailwind classes (no build step needed here),
// but for production you'll want Tailwind included or swap classes for plain CSS.
// You can deploy as-is to Netlify/Vercel after scaffolding with create-react-app / Vite,
// or export the JSX structure to plain HTML if you prefer. All images are placeholders —
// replace the src URLs with your own royalty-free images (Unsplash/Pexels) before going live.

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top bar */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/80 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <a href="#home" className="font-semibold text-xl tracking-tight">Luxury Italy by Dott.ssa <span className="italic">Nisserine Bousselhame</span></a>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#services" className="hover:text-slate-600">Servizi</a>
            <a href="#itineraries" className="hover:text-slate-600">Itinerari</a>
            <a href="#process" className="hover:text-slate-600">Come funziona</a>
            <a href="#contact" className="hover:text-slate-600">Contatti</a>
          </nav>
          <div className="flex items-center gap-2 text-xs">
            <span className="px-2 py-1 rounded-full bg-slate-900 text-white">AR</span>
            <span className="px-2 py-1 rounded-full bg-slate-200">IT</span>
            <span className="px-2 py-1 rounded-full bg-slate-200">EN</span>
            <span className="px-2 py-1 rounded-full bg-slate-200">FR</span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1543349689-9a4d426bee8d?q=80&w=1600&auto=format&fit=crop"
            alt="Milano luxury shopping"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-32 text-white">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight drop-shadow-lg">
              Interprete, accompagnatrice e <span className="whitespace-nowrap">organizzatrice logistica</span> per famiglie del Golfo in Italia
            </h1>
            <p className="mt-5 text-lg md:text-xl text-white/90">
              Italiano • العربية • English • Français — incontri d'affari impeccabili + itinerari privati di lusso per la famiglia.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="px-5 py-3 rounded-2xl bg-white text-slate-900 font-medium shadow hover:shadow-md">Prenota una call</a>
              <a href="#itineraries" className="px-5 py-3 rounded-2xl border border-white/70 text-white font-medium hover:bg-white/10">Scopri gli itinerari</a>
            </div>
            {/* Arabic tagline */}
            <p className="mt-8 text-base md:text-lg" dir="rtl">
              <span className="bg-white/20 px-3 py-1 rounded-xl">خدمات ترجمة ومرافقة فاخرة في إيطاليا — لكل شيء نعتني به.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Trust badges / highlights */}
      <section className="mx-auto max-w-6xl px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          ["AR/IT/EN/FR", "Lingue"],
          ["NDA & Discrezione", "Confidenzialità"],
          ["Auto con autista", "Trasporti"],
          ["Pagamenti flessibili", "Fatturazione"],
        ].map(([lead, sub], i) => (
          <div key={i} className="rounded-2xl bg-slate-50 p-5 border border-slate-200">
            <div className="text-sm text-slate-500">{sub}</div>
            <div className="text-xl font-semibold">{lead}</div>
          </div>
        ))}
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold">Servizi di interpretariato & concierge</h2>
        <p className="mt-3 text-slate-600 max-w-3xl">
          Supporto linguistico per meeting, fiere e trattative. Coordinamento logistico end‑to‑end per la famiglia: hotel, ristoranti halal‑friendly, trasporti privati, biglietti priority, guide locali selezionate.
        </p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Interpretariato business",
              desc: "Consecutiva/sussurrata per riunioni, ispezioni, closing. Terminologia tecnico‑commerciale in AR/IT/EN/FR.",
              img: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop",
            },
            {
              title: "Logistica premium",
              desc: "Transfer privati, prenotazioni, gestione cambi ultima ora. Itinerari family‑friendly.",
              img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200&auto=format&fit=crop",
            },
            {
              title: "Discrezione & sicurezza",
              desc: "Massima riservatezza. NDA su richiesta. Coordinamento con security personale.",
              img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
            },
          ].map((c, i) => (
            <article key={i} className="group rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md bg-white">
              <img src={c.img} alt={c.title} className="h-44 w-full object-cover group-hover:scale-[1.02] transition" />
              <div className="p-5">
                <h3 className="text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-slate-600 text-sm">{c.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Itineraries */}
      <section id="itineraries" className="bg-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-3xl md:text-4xl font-bold">Itinerari su misura</h2>
          <p className="mt-3 text-slate-600 max-w-3xl">
            Tutto incluso su richiesta: interprete presente, mezzi privati, prenotazioni, ingressi priority dove disponibili. Family‑friendly.
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 1. Shopping Milano */}
            <ItineraryCard
              title="Milano Luxury Shopping"
              city="Milano"
              bullets={[
                "Personal shopping nel Quadrilatero (Via Montenapoleone, Spiga)",
                "Transfer con autista, parcheggi dedicati",
                "Interpreter AR/IT/EN/FR per boutique e trattative tax‑free",
              ]}
              photo="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop"
              ctaLabel="Richiedi preventivo"
            />

            {/* 2. Lago di Como con barca */}
            <ItineraryCard
              title="Lago di Como in barca privata"
              city="Como / Bellagio"
              bullets={[
                "Crociera privata con skipper (2–6 ore)",
                "Sosta pranzo vista lago, gelato a Bellagio",
                "Transfer A/R da Milano o aeroporto",
              ]}
              photo="https://images.unsplash.com/photo-1596031520601-bc644363b8f0?q=80&w=1600&auto=format&fit=crop"
              ctaLabel="Blocca una data"
            />

            {/* 3. Venezia */}
            <ItineraryCard
              title="Venezia Iconic Day"
              city="Venezia"
              bullets={[
                "Taxi acqueo privato e gondola",
                "San Marco & Palazzo Ducale con guide selezionate",
                "Ristoranti halal‑friendly, shopping vetro di Murano",
              ]}
              photo="https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?q=80&w=1600&auto=format&fit=crop"
              ctaLabel="Verifica disponibilità"
            />

            {/* 4. Modena/Maranello Ferrari */}
            <ItineraryCard
              title="Esperienza Ferrari (Maranello/Modena)"
              city="Emilia‑Romagna"
              bullets={[
                "Museo Ferrari (Maranello/Modena); tour stabilimento soggetto a disponibilità",
                "Pranzo emiliano premium; opzioni driver‑experience su pista (se disponibili)",
                "Transfer A/R e interprete dedicata",
              ]}
              photo="https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=1600&auto=format&fit=crop"
              ctaLabel="Prenota info"
            />
          </div>

          <div className="mt-8 text-sm text-slate-500">
            * Alcune attività (tour stabilimenti, accessi speciali) dipendono dalle policy dei partner e disponibilità.
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold">Come funziona</h2>
        <ol className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            ["Call conoscitiva (15' gratis)", "Capire obiettivi business e desideri della famiglia"],
            ["Proposta su misura", "Itinerario, tempi, opzioni e preventivo"],
            ["Gestione completa", "Trasporti, prenotazioni, assistenza e interpretariato"],
          ].map(([t, d], i) => (
            <li key={i} className="rounded-2xl border border-slate-200 p-6 bg-white shadow-sm">
              <div className="text-sm text-slate-500">Step {i + 1}</div>
              <div className="mt-1 text-xl font-semibold">{t}</div>
              <p className="mt-2 text-slate-600">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-slate-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-3xl md:text-4xl font-bold">Contatti & prenotazioni</h2>
          <p className="mt-3 text-white/80 max-w-2xl">
            Scrivimi su WhatsApp o email. Risposta entro poche ore. Possibilità di NDA e pagamenti aziendali.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              className="rounded-2xl bg-white text-slate-900 p-6 border border-white/20 shadow hover:shadow-md"
              href="https://wa.me/393515168931?text=Salve%2C%20vorrei%20informazioni%20su%20interpretariato%20e%20itinerari%20di%20lusso%20in%20Italia." target="_blank" rel="noreferrer"
            >
              <div className="text-sm text-slate-500">WhatsApp</div>
              <div className="text-xl font-semibold">+39 351 516 8931</div>
              <p className="mt-2 text-slate-600">Messaggio precompilato in IT/EN/AR disponibile.</p>
            </a>
            <a className="rounded-2xl bg-white text-slate-900 p-6 border border-white/20 shadow hover:shadow-md" href="mailto:contact@nisserinebousselhame.com?subject=Richiesta%20info%20—%20Luxury%20Italy">
              <div className="text-sm text-slate-500">Email</div>
              <div className="text-xl font-semibold">contact@nisserinebousselhame.com</div>
              <p className="mt-2 text-slate-600">Ricevi una proposta entro 24h (feriali).</p>
            </a>
            <div className="rounded-2xl bg-white text-slate-900 p-6 border border-white/20 shadow">
              <div className="text-sm text-slate-500">Disponibilità</div>
              <div className="text-xl font-semibold">Milano • Como • Venezia • Emilia</div>
              <p className="mt-2 text-slate-600">Altre città su richiesta (Roma, Firenze, Costiera Amalfitana).</p>
            </div>
          </div>

          <div className="mt-10 text-sm text-white/70">
            {/* Arabic contact line */}
            <p dir="rtl">للاستفسار والحجوزات: واتساب أو بريد إلكتروني — الرد خلال ساعات العمل.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-slate-500 flex flex-col md:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Luxury Italy by Nisserine Bousselhame. Tutti i diritti riservati.</p>
          <p>
            P.IVA / Codice fiscale (se disponibile) · <a className="underline" href="#">Privacy</a> · <a className="underline" href="#">Termini</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

function ItineraryCard({ title, city, bullets, photo, ctaLabel }) {
  return (
    <article className="group rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-md">
      <div className="relative h-56">
        <img src={photo} alt={title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.02] transition" />
        <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/60 text-white text-xs">{city}</div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-semibold">{title}</h3>
        <ul className="mt-3 space-y-2 text-slate-600 text-sm list-disc list-inside">
          {bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
        <div className="mt-5">
          <a href="#contact" className="inline-block px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-sm font-medium">{ctaLabel}</a>
        </div>
      </div>
    </article>
  );
}
