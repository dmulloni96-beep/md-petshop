import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PRODUCTS, STORE, discount, fmt, productMsg, waLink, type Product } from "@/data/store";
import { WaIcon } from "@/components/icons";

const spotlight = PRODUCTS.find((p) => p.id === "pro-plan-esterilizados")!;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MD Petshop · Alimento y cuidado en San Lorenzo" },
      { name: "description", content: "Alimento para perros y gatos, higiene, envíos en San Lorenzo y alrededores, retiro en tienda y atención por WhatsApp." },
      { property: "og:title", content: "MD Petshop · Alimento y cuidado en San Lorenzo" },
      { property: "og:description", content: "Productos, precios actualizados, envíos y retiro en Av. San Martín 565. Consultanos por WhatsApp." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: spotlight.image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: spotlight.image },
    ],
  }),
  component: Index,
});

const NAV = [
  ["Productos", "productos"], ["Asesoría", "asesoria"], ["Cómo comprar", "como-comprar"], ["Local y envíos", "local"], ["FAQ", "faq"],
] as const;

const btnWa = "inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp text-whatsapp-foreground font-medium transition-colors hover:bg-whatsapp-hover";
const btnDark = "inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground font-medium transition-opacity hover:opacity-85";

function Index() {
  const [quick, setQuick] = useState<Product | null>(null);
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Catalog onOpen={setQuick} />
        <Spotlight />
        <Trust />
        <HowToBuy />
        <Local />
        <Faq />
      </main>
      <footer className="border-t px-5 py-10 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} {STORE.name} · {STORE.address}</p>
        <a href={`mailto:${STORE.email}`} className="mt-2 inline-block hover:text-foreground">{STORE.email}</a>
      </footer>
      <a href="#asesoria" className="fixed bottom-5 left-5 z-40 rounded-full border bg-background/90 px-4 py-3 text-sm font-medium shadow-lg backdrop-blur hover:bg-secondary">
        🐾 Asesoría de alimentos
      </a>
      <a href={waLink(`¡Hola ${STORE.name}! Quería hacer una consulta.`)} target="_blank" rel="noreferrer" aria-label="WhatsApp"
        className={`${btnWa} fixed bottom-5 right-5 z-40 size-14 shadow-xl`}>
        <WaIcon className="size-7" />
      </a>
      {quick && <QuickView p={quick} onClose={() => setQuick(null)} />}
    </div>
  );
}

function Header() {
  return (
    <header className="glass sticky top-0 z-50 border-b">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#" aria-label="MD Petshop, inicio" className="flex items-center">
          <img src={STORE.logo} alt="MD Petshop" className="h-10 w-28 object-contain" />
        </a>
        <nav className="hidden gap-7 text-sm text-muted-foreground md:flex">
          {NAV.map(([l, id]) => <a key={id} href={`#${id}`} className="transition-colors hover:text-foreground">{l}</a>)}
        </nav>
        <a href={waLink(`¡Hola ${STORE.name}! Quería hacer una consulta.`)} target="_blank" rel="noreferrer" className={`${btnWa} px-4 py-2 text-sm`}>
          <WaIcon /> <span className="hidden sm:inline">Escribinos</span><span className="sm:hidden">WhatsApp</span>
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="fade-up mx-auto max-w-4xl px-5 pb-10 pt-16 text-center md:pt-24">
      <p className="text-sm font-medium text-muted-foreground">Todo lo que tu mascota necesita</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl">
        Alimentación balanceada<br /><span className="text-muted-foreground">para una vida más sana</span>
      </h1>
      <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
        Alimento para perros y gatos, higiene y atención personalizada. Comprá por WhatsApp, retirá en el local o coordiná tu envío.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {["🚚 Envíos", "📍 Retiro en Av. San Martín 565", "🐾 Perros y gatos", "💬 Atención por WhatsApp"].map((b) => (
          <span key={b} className="rounded-full border bg-secondary px-3.5 py-1.5 text-sm">{b}</span>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href="#productos" className={`${btnDark} px-6 py-3`}>Ver productos</a>
        <a href="#asesoria" className="inline-flex items-center rounded-full px-6 py-3 font-medium text-foreground hover:bg-secondary">¿Qué alimento elegir? ›</a>
      </div>
    </section>
  );
}

const PETS = ["Todos", "Perros", "Gatos", "Ambos"] as const;
const CATS = ["Todos", "Alimento seco", "Alimento húmedo", "Golosinas", "Higiene"] as const;
const SIZES = ["Todos", "Hasta 1 kg", "10 a 15 kg", "20 kg o más", "A consultar", "Único"] as const;

function Chip({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button onClick={onClick} className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm transition-colors ${active ? "bg-primary text-primary-foreground" : "bg-background text-foreground hover:bg-accent border"}`}>
      {children}
    </button>
  );
}

function Catalog({ onOpen }: { onOpen: (p: Product) => void }) {
  const [q, setQ] = useState("");
  const [pet, setPet] = useState<string>("Todos");
  const [cat, setCat] = useState<string>("Todos");
  const [size, setSize] = useState<string>("Todos");
  const [sort, setSort] = useState("destacados");

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    const r = PRODUCTS.filter((p) =>
      (pet === "Todos" || p.pet === pet) && (cat === "Todos" || p.category === cat) && (size === "Todos" || p.size === size) &&
      (!s || [p.name, p.pet, p.size, p.format, p.variant, p.category, p.keywords].join(" ").toLowerCase().includes(s)));
    if (sort === "asc") r.sort((a, b) => a.price - b.price);
    if (sort === "desc") r.sort((a, b) => b.price - a.price);
    if (sort === "destacados") r.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    return r;
  }, [q, pet, cat, size, sort]);

  const dirty = q || pet !== "Todos" || cat !== "Todos" || size !== "Todos" || sort !== "destacados";
  const clear = () => { setQ(""); setPet("Todos"); setCat("Todos"); setSize("Todos"); setSort("destacados"); };

  return (
    <section id="productos" className="bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">Productos</h2>
            <p className="mt-2 text-muted-foreground">Confirmá stock y coordiná tu compra por WhatsApp.</p>
          </div>
        </div>

        <div className="mt-8 space-y-3 rounded-3xl border bg-background p-4 md:p-5">
          <div className="flex flex-col gap-3 md:flex-row">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar: Pro Plan, gato, 20 kg…"
              className="h-11 flex-1 rounded-full border bg-secondary px-5 text-sm outline-none focus:ring-2 focus:ring-ring" />
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-11 rounded-full border bg-secondary px-4 text-sm outline-none" aria-label="Ordenar productos">
              <option value="destacados">Destacados primero</option>
              <option value="asc">Precio: menor a mayor</option>
              <option value="desc">Precio: mayor a menor</option>
            </select>
          </div>
          <Row label="Mascota">{PETS.map((v) => <Chip key={v} active={pet === v} onClick={() => setPet(v)}>{v}</Chip>)}</Row>
          <Row label="Categoría">{CATS.map((v) => <Chip key={v} active={cat === v} onClick={() => setCat(v)}>{v}</Chip>)}</Row>
          <Row label="Presentación">{SIZES.map((v) => <Chip key={v} active={size === v} onClick={() => setSize(v)}>{v}</Chip>)}</Row>
          <div className="flex items-center justify-between pt-1 text-sm">
            <span className="text-muted-foreground"><strong className="text-foreground">{list.length}</strong> {list.length === 1 ? "producto" : "productos"}</span>
            {dirty && <button onClick={clear} className="font-medium underline-offset-4 hover:underline">Limpiar filtros</button>}
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => <Card key={p.id} p={p} onOpen={onOpen} />)}
        </div>
        {list.length === 0 && (
          <div className="mt-10 rounded-3xl bg-background p-10 text-center">
            <p className="text-lg font-medium">No encontramos productos con esos filtros.</p>
            <p className="mt-1 text-muted-foreground">Escribinos y te ayudamos a buscar otra opción.</p>
            <a href={waLink(`¡Hola! Estoy buscando: ${q || "un producto"}. ¿Me ayudan?`)} target="_blank" rel="noreferrer" className={`${btnWa} mt-5 px-5 py-2.5`}><WaIcon /> Preguntar por WhatsApp</a>
          </div>
        )}
      </div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-24 shrink-0 text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</span>
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">{children}</div>
    </div>
  );
}

const badge = (p: Product) => (p.featured ? "✨ Destacado" : p.pet === "Gatos" ? "🐱 Gatos" : p.pet === "Perros" ? "🐾 Perros" : "🐾🐱 Ambos");

function Card({ p, onOpen }: { p: Product; onOpen: (p: Product) => void }) {
  return (
    <article className="lift flex flex-col rounded-3xl bg-card p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium">{badge(p)}</span>
        {p.stock === "out" && <span className="text-xs font-medium text-destructive">Sin stock</span>}
      </div>
      <button onClick={() => onOpen(p)} className="relative mt-4 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-secondary transition-transform hover:scale-[1.01]" aria-label={`Ver ${p.name}`}>
        <img src={p.image} alt={p.name} loading="lazy" className="size-full object-contain p-5" />
        <span className="absolute bottom-3 right-3 rounded-full bg-background/90 px-2.5 py-1 text-xs">{p.format}</span>
      </button>
      <h3 className="mt-4 text-lg font-semibold tracking-tight">{p.name}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{p.spec}</p>
      <div className="mt-auto pt-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          {p.presentations ? (
            <div className="flex flex-col gap-1">
              {p.presentations.map((s) => (
                <div key={s.label} className="flex items-baseline gap-2">
                  <span className="text-sm text-muted-foreground">{s.label}</span>
                  <span className="text-lg font-semibold tracking-tight">{fmt(s.price)}</span>
                </div>
              ))}
            </div>
          ) : (
            <div>
              <span className="text-2xl font-semibold tracking-tight">{fmt(p.price)}</span>
              {p.previousPrice && <span className="ml-2 text-sm text-muted-foreground line-through">{fmt(p.previousPrice)}</span>}
            </div>
          )}
          {p.previousPrice
            ? <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium">{discount(p)}% OFF</span>
            : p.stock === "ok" && <span className="text-xs text-muted-foreground">Disponible</span>}
        </div>
        <div className="mt-5 grid grid-cols-[1fr_auto] gap-2">
          <a href={waLink(productMsg(p))} target="_blank" rel="noreferrer" className={`${btnDark} px-4 py-2.5 text-sm`}><WaIcon /> {p.stock === "out" ? "Consultar reposición" : "Consultar por WhatsApp"}</a>
          <button onClick={() => onOpen(p)} className="rounded-full border px-4 text-sm font-medium hover:bg-secondary">Detalles</button>
        </div>
      </div>
    </article>
  );
}

function QuickView({ p, onClose }: { p: Product; onClose: () => void }) {
  const shots = (p.presentations ?? []).filter((s) => s.image).map((s) => ({ label: s.label, image: s.image as string }));
  const gallery = shots.length > 1 ? shots : [{ label: p.format, image: p.image }];
  const [shot, setShot] = useState(() => Math.max(0, gallery.findIndex((s) => s.image === p.image)));
  const cur = gallery[shot] ?? gallery[0];
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-foreground/40 p-0 backdrop-blur-sm sm:items-center sm:p-5" onClick={onClose}>
      <div className="fade-up max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-background p-6 sm:rounded-3xl" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={p.name}>
        <div className="flex justify-between">
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium">{badge(p)}</span>
          <button onClick={onClose} className="size-8 rounded-full bg-secondary text-lg leading-none" aria-label="Cerrar">×</button>
        </div>
        <div className="mt-4 flex aspect-video items-center justify-center rounded-2xl bg-secondary">
          <img src={cur?.image ?? p.image} alt={p.name} className="size-full object-contain p-6" />
        </div>
        {gallery.length > 1 && (
          <div className="mt-3 flex gap-2">
            {gallery.map((s, i) => (
              <button key={s.label} type="button" onClick={() => setShot(i)} aria-label={`Ver foto de ${s.label}`} aria-pressed={i === shot}
                className={`size-16 overflow-hidden rounded-xl bg-secondary p-1.5 transition ${i === shot ? "ring-2 ring-primary" : "opacity-70 hover:opacity-100"}`}>
                <img src={s.image} alt="" className="size-full object-contain" />
              </button>
            ))}
          </div>
        )}
        <h3 className="mt-5 text-2xl font-semibold tracking-tight">{p.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          {[["Mascota", p.pet], ["Categoría", p.category], ["Presentación", p.format], ["Variante", p.variant]].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-secondary p-3"><dt className="text-muted-foreground">{k}</dt><dd className="font-medium">{v}</dd></div>
          ))}
        </dl>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          {p.presentations ? (
            <div className="flex flex-col gap-1.5">
              {p.presentations.map((s) => (
                <div key={s.label} className="flex items-baseline justify-between gap-3">
                  <span className="text-sm text-muted-foreground">{s.label}</span>
                  <span className="text-2xl font-semibold">{fmt(s.price)}</span>
                </div>
              ))}
            </div>
          ) : (
            <div>
              <span className="text-3xl font-semibold">{fmt(p.price)}</span>
              {p.previousPrice && <span className="ml-2 text-sm text-muted-foreground line-through">{fmt(p.previousPrice)}</span>}
            </div>
          )}
          {p.stock === "out" ? <span className="font-medium text-destructive">Sin stock</span> : p.previousPrice && <span className="rounded-full bg-secondary px-3 py-1 text-sm font-medium">{discount(p)}% OFF</span>}
        </div>
        <a href={waLink(productMsg(p))} target="_blank" rel="noreferrer" className={`${btnWa} mt-5 w-full py-3.5`}><WaIcon /> {p.stock === "out" ? "Consultar reposición" : "Consultar por WhatsApp"}</a>
        <p className="mt-3 text-center text-xs text-muted-foreground">Precios y stock publicados en la tienda actual. Confirmamos disponibilidad por WhatsApp.</p>
      </div>
    </div>
  );
}

const SPOTLIGHT_SPECS = [
  ["1 kg", "Presentación publicada."],
  ["OptiRenal®", "Ayuda a proteger la función renal."],
  ["Control de peso", "Formulado con menos calorías para gatos castrados."],
  ["Menos bolas de pelo", "Con fuentes de fibras naturales de soja y celulosa."],
];

function Spotlight() {
  return (
    <section id="asesoria" className="bg-ink py-16 text-ink-foreground md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Advisor />
      </div>
    </section>
  );
}

const PET_OPTIONS = ["Perro", "Gato"] as const;
const ADVISOR = {
  Perro: { stages: ["Cachorro", "Adulto", "Adulto +7"], third: "Tamaño", thirdOpts: ["Pequeño", "Mediano", "Grande"] },
  Gato: { stages: ["Cachorro", "Adulto", "Esterilizado"], third: "Salud", thirdOpts: ["No tiene problemas urinarios", "Tiene problemas urinarios"] },
} as const;

function Advisor() {
  const [pet, setPet] = useState<(typeof PET_OPTIONS)[number]>("Perro");
  const [stage, setStage] = useState<string>("Adulto");
  const [third, setThird] = useState<string>("Mediano");
  const cfg = ADVISOR[pet];
  const choosePet = (v: (typeof PET_OPTIONS)[number]) => {
    setPet(v);
    setStage("Adulto");
    setThird(v === "Perro" ? "Mediano" : "No tiene problemas urinarios");
  };
  const msg = `¡Hola ${STORE.name}! Busco asesoramiento para elegir un alimento 🐾\n• Mascota: ${pet}\n• Etapa: ${stage}\n• ${cfg.third}: ${third}\n¿Qué opción me recomiendan?`;
  const Opt = ({ v, a, on }: { v: string; a: boolean; on: () => void }) => (
    <button onClick={on} className={`rounded-full px-4 py-2 text-sm transition-colors ${a ? "bg-ink-foreground text-ink" : "border border-ink-border hover:bg-ink-2"}`}>{v}</button>
  );
  return (
    <div className="rounded-3xl border border-ink-border bg-ink-2 p-6 md:p-10">
      <h3 className="text-2xl font-semibold tracking-tight md:text-4xl">Te ayudamos a elegir.</h3>
      <p className="mt-2 text-ink-muted">Contanos tres cosas de tu mascota y enviá la consulta lista por WhatsApp.</p>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="space-y-5">
          <div><p className="mb-2 text-sm text-ink-muted">1. Mascota</p><div className="flex flex-wrap gap-2">{PET_OPTIONS.map((v) => <Opt key={v} v={v === "Perro" ? "🐶 Perro" : "🐱 Gato"} a={pet === v} on={() => choosePet(v)} />)}</div></div>
          <div><p className="mb-2 text-sm text-ink-muted">2. Etapa</p><div className="flex flex-wrap gap-2">{cfg.stages.map((v) => <Opt key={v} v={v} a={stage === v} on={() => setStage(v)} />)}</div></div>
          <div><p className="mb-2 text-sm text-ink-muted">3. {cfg.third}</p><div className="flex flex-wrap gap-2">{cfg.thirdOpts.map((v) => <Opt key={v} v={v} a={third === v} on={() => setThird(v)} />)}</div></div>
        </div>
        <div className="flex flex-col rounded-2xl bg-ink p-6">
          <p className="text-sm text-ink-muted">Tu consulta</p>
          <p className="mt-4 text-2xl font-semibold">{pet} · {stage.toLowerCase()} · {pet === "Perro" ? `tamaño ${third.toLowerCase()}` : third.toLowerCase()}</p>
          <p className="mt-3 text-ink-muted">Si tu mascota tiene alguna condición particular o sigue una indicación veterinaria, contanos en el mensaje.</p>
          <a href={waLink(msg)} target="_blank" rel="noreferrer" className={`${btnWa} mt-auto w-full py-3 pt-3`}><WaIcon /> Enviar perfil por WhatsApp</a>
        </div>
      </div>
    </div>
  );
}

function Trust() {
  const items = [
    ["🚚", "Envíos GRATIS", "En San Lorenzo y Ricardone, de lunes a sábado."],
    ["📅", "Envíos a otras localidades", "Se coordinan para viernes y sábados con un costo mínimo."],
    ["📍", "Retiro en tienda", "Av. San Martín 565, San Lorenzo. Coordiná el retiro por WhatsApp."],
    ["💬", "Atención por WhatsApp", "Consultanos por productos, presentaciones, stock y alimentación de tu mascota."],
  ];
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <h2 className="text-center text-3xl font-semibold tracking-tight md:text-5xl">Cerca tuyo, como siempre.</h2>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(([i, t, d]) => (
          <div key={t} className="rounded-3xl bg-secondary p-6">
            <span className="text-2xl">{i}</span><p className="mt-3 font-semibold">{t}</p><p className="mt-1 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const STEPS = [
  ["01", "Elegí tu producto", "Usá la búsqueda y los filtros para encontrar el alimento o producto que buscás."],
  ["02", "Escribinos por WhatsApp", "El botón ya completa el mensaje con el producto, la presentación y el precio."],
  ["03", "Coordiná envío o retiro", "Confirmamos stock y combinamos la entrega en la zona o el retiro en Av. San Martín 565."],
];

function HowToBuy() {
  return (
    <section id="como-comprar" className="bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-center text-3xl font-semibold tracking-tight md:text-5xl">Comprar es simple.</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {STEPS.map(([n, t, d]) => (
            <div key={n} className="rounded-3xl bg-card p-7">
              <span className="text-sm font-semibold text-muted-foreground">{n}</span>
              <p className="mt-5 text-xl font-semibold">{t}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Local() {
  return (
    <section id="local" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">Local y envíos.</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl bg-secondary p-7">
          <p className="text-sm text-muted-foreground">📍 Nuestro local</p>
          <p className="mt-2 text-xl font-semibold">{STORE.address}</p>
          <ul className="mt-5 space-y-2 text-sm">
            {STORE.hours.map((h) => <li key={h.d} className="flex justify-between gap-4 border-b pb-2"><span className="text-muted-foreground">{h.d}</span><span className="text-right font-medium">{h.h}</span></li>)}
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">También podés escribirnos a <a href={`mailto:${STORE.email}`} className="underline underline-offset-2">{STORE.email}</a>.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={STORE.mapsUrl} target="_blank" rel="noreferrer" className={`${btnDark} px-5 py-2.5 text-sm`}>Abrir en Google Maps</a>
            <a href={waLink(`¡Hola! Quiero coordinar un retiro en el local de Av. San Martín 565.`)} target="_blank" rel="noreferrer" className={`${btnWa} px-5 py-2.5 text-sm`}><WaIcon /> Coordinar retiro</a>
          </div>
        </div>
        <div className="rounded-3xl bg-secondary p-7">
          <p className="text-sm text-muted-foreground">🚚 Envíos</p>
          <p className="mt-2 text-xl font-semibold">San Lorenzo y alrededores</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li>• Sin compra mínima.</li>
            <li>• <strong>San Lorenzo y Ricardone:</strong> de lunes a sábado.</li>
            <li>• <strong>Otras localidades:</strong> viernes y sábados, a coordinar.</li>
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{STORE.deliveryAreas.join(" · ")}</p>
          <a href={waLink(`¡Hola! Quiero coordinar un envío. Mi localidad y dirección son: `)} target="_blank" rel="noreferrer" className={`${btnWa} mt-6 px-5 py-2.5 text-sm`}><WaIcon /> Coordinar envío</a>
        </div>
      </div>
    </section>
  );
}

const FAQ = [
  ["¿Dónde hacen envíos?", `Hacemos envíos en ${STORE.deliveryAreas.join(", ")}. La compra mínima para envíos es de ${fmt(STORE.deliveryMinimum)}.`],
  ["¿Qué días entregan?", "En San Lorenzo y Ricardone, de lunes a sábado. A otras localidades, los viernes y sábados, siempre coordinando previamente por WhatsApp."],
  ["¿Dónde puedo retirar mi compra?", `En ${STORE.address}. Escribinos por WhatsApp para confirmar el pedido y coordinar el retiro.`],
  ["¿Cómo compro desde esta página?", "Tocá el botón de WhatsApp del producto que te interesa. El mensaje ya incluye su nombre, presentación y precio; solo tenés que enviarlo."],
  ["¿Me ayudan a elegir un alimento?", "¡Claro! Contanos la especie, edad, tamaño y cualquier indicación veterinaria de tu mascota. Te respondemos por WhatsApp."],
];

function Faq() {
  return (
    <section id="faq" className="bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-5">
        <h2 className="text-center text-3xl font-semibold tracking-tight md:text-5xl">Preguntas frecuentes.</h2>
        <div className="mt-10 divide-y rounded-3xl bg-card px-6">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                {q}<span className="text-xl text-muted-foreground transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
