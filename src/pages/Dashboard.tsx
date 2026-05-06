import React from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

type NavKey = "vue" | "chantiers" | "catalogue" | "regles" | "exports" | "admin";

const palette = {
  ink: "#1C1C1C",
  steel: "#7D7D7D",
  azure: "#4A90E2",
  sand: "#D2B48C",
  pine: "#355E3B",
};

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function Icon({
  name,
  className,
}: {
  name:
    | "spark"
    | "grid"
    | "folder"
    | "tag"
    | "bolt"
    | "download"
    | "shield"
    | "users"
    | "arrow"
    | "check";
  className?: string;
}) {
  const common = "stroke-current fill-none";
  const c = cx("h-5 w-5", className);
  switch (name) {
    case "spark":
      return (
        <svg viewBox="0 0 24 24" className={c} aria-hidden="true">
          <path className={common} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M12 2l1.1 4.3L17 8l-3.9 1.7L12 14l-1.1-4.3L7 8l3.9-1.7L12 2z" />
          <path className={common} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M19 12l.7 2.6L22 16l-2.3 1.1L19 20l-.7-2.9L16 16l2.3-1.4L19 12z" />
        </svg>
      );
    case "grid":
      return (
        <svg viewBox="0 0 24 24" className={c} aria-hidden="true">
          <path className={common} strokeWidth="1.8" strokeLinecap="round" d="M4 7.5h16M4 16.5h16" />
          <path className={common} strokeWidth="1.8" strokeLinecap="round" d="M7.5 4v16M16.5 4v16" />
        </svg>
      );
    case "folder":
      return (
        <svg viewBox="0 0 24 24" className={c} aria-hidden="true">
          <path className={common} strokeWidth="1.8" strokeLinejoin="round" d="M3.5 7.5a2.5 2.5 0 0 1 2.5-2.5h4.2l1.6 1.7H18a2.5 2.5 0 0 1 2.5 2.5v8.3A2.5 2.5 0 0 1 18 20H6a2.5 2.5 0 0 1-2.5-2.5V7.5z" />
        </svg>
      );
    case "tag":
      return (
        <svg viewBox="0 0 24 24" className={c} aria-hidden="true">
          <path className={common} strokeWidth="1.8" strokeLinejoin="round" d="M3.5 10.2V5.6A2.1 2.1 0 0 1 5.6 3.5h4.6c.6 0 1.1.2 1.6.6l8.2 8.2a2.3 2.3 0 0 1 0 3.3l-4.4 4.4a2.3 2.3 0 0 1-3.3 0L4.1 11.8c-.4-.4-.6-1-.6-1.6z" />
          <path className={common} strokeWidth="1.8" strokeLinecap="round" d="M7.5 7.5h.1" />
        </svg>
      );
    case "bolt":
      return (
        <svg viewBox="0 0 24 24" className={c} aria-hidden="true">
          <path className={common} strokeWidth="1.8" strokeLinejoin="round" d="M13 2L4.5 13.2H11L9.5 22l9-12.2H12L13 2z" />
        </svg>
      );
    case "download":
      return (
        <svg viewBox="0 0 24 24" className={c} aria-hidden="true">
          <path className={common} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M12 3v10m0 0l4-4m-4 4l-4-4" />
          <path className={common} strokeWidth="1.8" strokeLinecap="round" d="M4 17.5v2A1.5 1.5 0 0 0 5.5 21h13A1.5 1.5 0 0 0 20 19.5v-2" />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" className={c} aria-hidden="true">
          <path className={common} strokeWidth="1.8" strokeLinejoin="round" d="M12 2.8l7 3.4v7.1c0 4.6-3.1 8.4-7 9.9-3.9-1.5-7-5.3-7-9.9V6.2l7-3.4z" />
          <path className={common} strokeWidth="1.8" strokeLinecap="round" d="M9 12.2l2 2.1 4-4.4" />
        </svg>
      );
    case "users":
      return (
        <svg viewBox="0 0 24 24" className={c} aria-hidden="true">
          <path className={common} strokeWidth="1.8" strokeLinecap="round" d="M16.5 19.5c.9-1 2.2-1.6 3.5-1.6M14.5 10.2a4 4 0 1 1 0-.1" />
          <path className={common} strokeWidth="1.8" strokeLinecap="round" d="M3.7 19.6c1.4-1.8 3.7-2.9 6.3-2.9s4.9 1.1 6.3 2.9" />
          <path className={common} strokeWidth="1.8" strokeLinecap="round" d="M19.4 11.3a3.1 3.1 0 1 0 0-.1" />
        </svg>
      );
    case "arrow":
      return (
        <svg viewBox="0 0 24 24" className={c} aria-hidden="true">
          <path className={common} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M10 7l5 5-5 5" />
        </svg>
      );
    case "check":
      return (
        <svg viewBox="0 0 24 24" className={c} aria-hidden="true">
          <path className={common} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M5.5 12.5l4 4 9-10" />
        </svg>
      );
    default:
      return null;
  }
}

function StatChip({ label, value, tone }: { label: string; value: string; tone: "good" | "warn" | "info" }) {
  const toneClasses =
    tone === "good"
      ? "bg-emerald-500/10 text-emerald-200 ring-emerald-400/20"
      : tone === "warn"
        ? "bg-amber-500/10 text-amber-200 ring-amber-400/20"
        : "bg-sky-500/10 text-sky-200 ring-sky-400/20";
  return (
    <div className={cx("inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs ring-1", toneClasses)}>
      <span className="text-white/70">{label}</span>
      <span className="font-medium text-white">{value}</span>
    </div>
  );
}

function SparkBars({ values }: { values: number[] }) {
  const max = Math.max(...values, 1);
  return (
    <div className="flex items-end gap-1">
      {values.map((v, i) => (
        <motion.div
          key={i}
          className="w-1.5 rounded-full bg-white/80"
          initial={{ height: 4, opacity: 0.5 }}
          animate={{ height: Math.max(6, Math.round((v / max) * 28)), opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </div>
  );
}

function FancyCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 350, damping: 28 }}
      className={cx(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_20px_60px_-30px_rgba(0,0,0,0.8)] backdrop-blur-xl",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 [background:radial-gradient(1200px_circle_at_20%_0%,rgba(74,144,226,0.22),transparent_50%),radial-gradient(900px_circle_at_90%_30%,rgba(53,94,59,0.22),transparent_55%),radial-gradient(700px_circle_at_40%_110%,rgba(210,180,140,0.18),transparent_55%)] group-hover:opacity-100" />
      {children}
    </motion.div>
  );
}

const navItems: Array<{ key: NavKey; label: string; icon: Parameters<typeof Icon>[0]["name"]; hint: string }> = [
  { key: "vue", label: "Vue d’ensemble", icon: "grid", hint: "KPIs + synthèse instantanée" },
  { key: "chantiers", label: "Chantiers", icon: "folder", hint: "Lots, quantitatifs, variantes" },
  { key: "catalogue", label: "Catalogue", icon: "tag", hint: "Prix, articles, historiques" },
  { key: "regles", label: "Règles", icon: "bolt", hint: "Automatisation du chiffrage" },
  { key: "exports", label: "Exports", icon: "download", hint: "Excel, synthèses, partage" },
  { key: "admin", label: "Administration", icon: "shield", hint: "Rôles, tenants, sécurité" },
];

const mock = {
  chantiers: [
    { nom: "Résidence Alba", ville: "Lyon", etat: "En cours", progression: 62, budget: "1,84 M€", delta: "+3,2%" },
    { nom: "Extension école Jules-Ferry", ville: "Nantes", etat: "Validation", progression: 38, budget: "620 k€", delta: "-1,1%" },
    { nom: "Rénovation bureaux Atrium", ville: "Paris", etat: "Étude", progression: 18, budget: "940 k€", delta: "+0,6%" },
  ],
  activite: [
    { t: "Il y a 6 min", m: "Variante ajoutée sur le lot Gros œuvre — Résidence Alba." },
    { t: "Il y a 22 min", m: "Historique prix mis à jour : BA13 hydrofuge (janvier → avril)." },
    { t: "Il y a 1 h", m: "Règle appliquée : TVA par famille + marge chantier." },
    { t: "Il y a 2 h", m: "Export Excel généré : Synthèse lots + DPGF." },
  ],
  pipeline: [
    { k: "Saisie", d: "Quantitatifs, unités, variantes", s: "Terminé" },
    { k: "Règles", d: "TVA, marge, arrondis, priorités", s: "Terminé" },
    { k: "Lignes", d: "Déboursés, sous-détails, options", s: "En cours" },
    { k: "Synthèse", d: "Lots, totaux, écarts, scénarios", s: "À faire" },
    { k: "Export", d: "Excel prêt pour le client", s: "À faire" },
  ],
};

function Topbar({ active, setActive }: { active: NavKey; setActive: (k: NavKey) => void }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <div className="relative grid h-9 w-9 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10">
          <motion.div
            className="absolute inset-0 rounded-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              background: `radial-gradient(120% 120% at 20% 10%, rgba(74,144,226,0.55), transparent 60%), radial-gradient(120% 120% at 90% 80%, rgba(53,94,59,0.55), transparent 55%)`,
            }}
          />
          <div className="relative text-white">
            <Icon name="spark" />
          </div>
        </div>
        <div className="leading-tight">
          <div className="text-sm font-semibold text-white">Chiffrage BTP</div>
          <div className="text-xs text-white/60">Shell SaaS — démo UI immersive</div>
        </div>
      </div>

      <div className="hidden items-center gap-2 md:flex">
        <button
          type="button"
          onClick={() => setActive(active === "admin" ? "vue" : "admin")}
          className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 backdrop-blur hover:bg-white/10"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/5 ring-1 ring-white/10">
            <Icon name="users" className="h-4 w-4 text-white/80" />
          </span>
          <span className="hidden lg:inline">Accès</span>
          <span className="text-white/60">Démo</span>
          <span className="ml-1 hidden text-white/40 lg:inline">•</span>
          <span className="hidden text-white/60 lg:inline">Multi-tenant</span>
          <span className="ml-1 text-white/50 transition-transform group-hover:translate-x-0.5">
            <Icon name="arrow" className="h-4 w-4" />
          </span>
        </button>
      </div>
    </div>
  );
}

function Sidebar({ active, setActive }: { active: NavKey; setActive: (k: NavKey) => void }) {
  return (
    <nav className="hidden w-[280px] shrink-0 flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl md:flex">
      <div className="flex items-center justify-between">
        <div className="text-xs font-medium uppercase tracking-[0.18em] text-white/50">Navigation</div>
        <div className="text-[11px] text-white/40">Raccourcis</div>
      </div>

      <div className="relative flex flex-col gap-1">
        {navItems.map((it) => {
          const selected = it.key === active;
          return (
            <button
              key={it.key}
              type="button"
              onClick={() => setActive(it.key)}
              className={cx(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition",
                selected ? "text-white" : "text-white/70 hover:text-white",
              )}
            >
              {selected && (
                <motion.div
                  layoutId="navActive"
                  className="absolute inset-0 rounded-xl bg-white/10 ring-1 ring-white/10"
                  transition={{ type: "spring", stiffness: 450, damping: 36 }}
                />
              )}
              <span className={cx("relative grid h-9 w-9 place-items-center rounded-lg ring-1 transition", selected ? "bg-white/10 ring-white/15" : "bg-white/5 ring-white/10 group-hover:bg-white/10")}>
                <Icon name={it.icon} className="h-4.5 w-4.5 text-white/80" />
              </span>
              <span className="relative flex-1">
                <div className="text-sm font-medium">{it.label}</div>
                <div className="text-xs text-white/50">{it.hint}</div>
              </span>
              <span className={cx("relative h-2 w-2 rounded-full", selected ? "bg-sky-300/90" : "bg-white/20 group-hover:bg-white/30")} />
            </button>
          );
        })}
      </div>

      <div className="mt-auto rounded-xl border border-white/10 bg-white/5 p-3">
        <div className="flex items-start gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 ring-1 ring-white/10">
            <Icon name="shield" className="h-4 w-4 text-white/80" />
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-white">Sécurité & RLS</div>
            <div className="mt-0.5 text-xs leading-relaxed text-white/60">
              Isolation des données par tenant, accès par rôles, traçabilité des actions.
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <StatChip label="RLS" value="Actif" tone="good" />
              <StatChip label="Audit" value="Prêt" tone="info" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

function MobileDock({ active, setActive }: { active: NavKey; setActive: (k: NavKey) => void }) {
  return (
    <div className="fixed bottom-3 left-0 right-0 z-40 px-3 md:hidden">
      <div className="mx-auto max-w-[560px] rounded-2xl border border-white/10 bg-[#0B0F1A]/70 p-2 shadow-[0_20px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl">
        <div className="flex items-center justify-between gap-2">
          {navItems.slice(0, 5).map((it) => {
            const selected = it.key === active;
            return (
              <button
                key={it.key}
                type="button"
                onClick={() => setActive(it.key)}
                className={cx(
                  "relative flex w-full flex-col items-center gap-1 rounded-xl px-2 py-2 text-xs transition",
                  selected ? "text-white" : "text-white/60",
                )}
              >
                {selected && (
                  <motion.div
                    layoutId="dockActive"
                    className="absolute inset-0 rounded-xl bg-white/10 ring-1 ring-white/10"
                    transition={{ type: "spring", stiffness: 450, damping: 36 }}
                  />
                )}
                <span className="relative">
                  <Icon name={it.icon} className="h-4.5 w-4.5" />
                </span>
                <span className="relative leading-none">{it.label.split(" ")[0]}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Hero({ active }: { active: NavKey }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 22]);
  const scale = useTransform(scrollY, [0, 700], [1, reduce ? 1 : 1.02]);
  const opacity = useTransform(scrollY, [0, 420], [1, 0.8]);

  const title =
    active === "catalogue"
      ? "Catalogue tarifaire vivant"
      : active === "regles"
        ? "Règles de chiffrage, sans friction"
        : active === "exports"
          ? "Exports Excel, prêts à livrer"
          : active === "chantiers"
            ? "Chantiers structurés, lots maîtrisés"
            : active === "admin"
              ? "Administration multi-tenant"
              : "Vue d’ensemble, tout au même endroit";

  const subtitle =
    active === "catalogue"
      ? "Historique des prix, familles, matériaux et variantes. Une base fiable pour chiffrer vite et bien."
      : active === "regles"
        ? "TVA, marges, arrondis et priorités. Les règles deviennent un moteur, pas un casse-tête."
        : active === "exports"
          ? "DPGF et synthèses lisibles. Un rendu premium, cohérent et partageable en un clic."
          : active === "chantiers"
            ? "De l’étude au chantier : quantitatifs, sous-détails, variantes et scénarios."
            : active === "admin"
              ? "Rôles, accès, tenants, audit. Une expérience admin claire et rassurante."
              : "KPIs, activité, pipeline et signaux faibles. Un cockpit qui donne confiance.";

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl md:p-8">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(900px circle at 10% 0%, rgba(74,144,226,0.34), transparent 55%), radial-gradient(900px circle at 80% 30%, rgba(53,94,59,0.28), transparent 60%), radial-gradient(700px circle at 50% 120%, rgba(210,180,140,0.24), transparent 55%)",
        }}
      />

      <div className="relative grid gap-6 md:grid-cols-[1.15fr_0.85fr] md:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <StatChip label="Next.js" value="15" tone="info" />
            <StatChip label="TypeScript" value="Strict" tone="info" />
            <StatChip label="UX" value="Premium" tone="good" />
            <StatChip label="PWA" value="Installable" tone="warn" />
          </div>

          <div className="mt-5">
            <AnimatePresence mode="wait">
              <motion.h1
                key={title}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="text-balance text-2xl font-semibold tracking-tight text-white md:text-4xl"
              >
                {title}
              </motion.h1>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.p
                key={subtitle}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.03 }}
                className="mt-3 max-w-[58ch] text-pretty text-sm leading-relaxed text-white/70 md:text-base"
              >
                {subtitle}
              </motion.p>
            </AnimatePresence>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-[#0B0F1A] shadow-[0_18px_60px_-30px_rgba(255,255,255,0.65)]"
              >
                Lancer une exploration guidée
                <span className="text-[#0B0F1A]/60 transition-transform group-hover:translate-x-0.5">
                  <Icon name="arrow" className="h-4 w-4" />
                </span>
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/12 bg-white/5 px-4 py-3 text-sm font-medium text-white/80 backdrop-blur hover:bg-white/10"
              >
                Voir la synthèse du pipeline
                <Icon name="bolt" className="h-4 w-4 text-white/70" />
              </motion.button>
            </div>
          </div>
        </div>

        <motion.div style={{ y, scale, opacity }} className="relative">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/30">
            <img
              alt="Chantier moderne avec structure et échafaudages"
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80"
              className="h-[240px] w-full object-cover opacity-90 md:h-[320px]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F1A]/90 via-[#0B0F1A]/40 to-transparent" />

            <div className="absolute bottom-4 left-4 right-4">
              <div className="grid gap-3 rounded-2xl border border-white/10 bg-[#0B0F1A]/65 p-4 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-medium text-white/70">Signal du jour</div>
                  <div className="text-xs text-white/55">Confiance</div>
                </div>
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <div className="text-lg font-semibold text-white">Écarts sous contrôle</div>
                    <div className="mt-0.5 text-xs text-white/60">Marge cible atteinte sur 2 lots clés.</div>
                  </div>
                  <div className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
                    <SparkBars values={[8, 10, 7, 12, 11, 14, 13, 16, 15]} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute -inset-6 -z-10 opacity-70 blur-2xl [background:radial-gradient(closest-side,rgba(74,144,226,0.18),transparent),radial-gradient(closest-side,rgba(53,94,59,0.14),transparent)]" />
        </motion.div>
      </div>
    </div>
  );
}

function KPIGrid() {
  const cards = [
    { k: "Chantiers actifs", v: "7", sub: "dont 3 en validation", tone: "from-sky-400/25 to-transparent" },
    { k: "Lots suivis", v: "48", sub: "règles appliquées automatiquement", tone: "from-emerald-400/25 to-transparent" },
    { k: "Lignes de chiffrage", v: "1 284", sub: "options & variantes incluses", tone: "from-amber-400/25 to-transparent" },
    { k: "Exports générés", v: "12", sub: "DPGF & synthèses premium", tone: "from-violet-400/25 to-transparent" },
  ] as const;

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((c) => (
        <FancyCard key={c.k} className="group">
          <div className={cx("absolute inset-0 opacity-100 [mask-image:radial-gradient(120px_120px_at_15%_10%,black,transparent)]", `bg-gradient-to-br ${c.tone}`)} />
          <div className="relative flex items-start justify-between gap-3">
            <div>
              <div className="text-xs font-medium text-white/60">{c.k}</div>
              <div className="mt-2 text-3xl font-semibold tracking-tight text-white">{c.v}</div>
              <div className="mt-1 text-xs text-white/55">{c.sub}</div>
            </div>
            <div className="rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
              <Icon name="spark" className="h-5 w-5 text-white/80" />
            </div>
          </div>
        </FancyCard>
      ))}
    </div>
  );
}

function ChartCard() {
  const series = [
    { label: "Gros œuvre", v: 74, c: "rgba(74,144,226,0.85)" },
    { label: "CVC", v: 49, c: "rgba(53,94,59,0.85)" },
    { label: "Électricité", v: 58, c: "rgba(210,180,140,0.85)" },
    { label: "Finitions", v: 41, c: "rgba(255,255,255,0.78)" },
  ];
  const max = Math.max(...series.map((s) => s.v), 1);

  return (
    <FancyCard className="group">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-white">Tendance par lot</div>
          <div className="mt-1 text-xs text-white/60">Avancement estimé vs cohérence des prix</div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70">Semaine en cours</div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-[1fr_140px] md:items-end">
        <div className="grid gap-3">
          {series.map((s, i) => (
            <div key={s.label} className="grid gap-2">
              <div className="flex items-center justify-between text-xs">
                <div className="text-white/75">{s.label}</div>
                <div className="text-white/55">{s.v}%</div>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-white/5 ring-1 ring-white/10">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: s.c }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${Math.round((s.v / max) * 100)}%` }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.9, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-xs text-white/60">Indice qualité</div>
          <div className="mt-1 text-2xl font-semibold text-white">A-</div>
          <div className="mt-2 text-xs leading-relaxed text-white/55">
            Règles cohérentes, historique des prix stable, écarts maîtrisés.
          </div>
        </div>
      </div>
    </FancyCard>
  );
}

function PipelineCard() {
  return (
    <FancyCard>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-white">Walking skeleton métier</div>
          <div className="mt-1 text-xs text-white/60">Du brut Excel à une expérience coopérative</div>
        </div>
        <div className="rounded-xl bg-white/5 p-2 ring-1 ring-white/10">
          <Icon name="bolt" className="h-4 w-4 text-white/75" />
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        {mock.pipeline.map((p, idx) => {
          const done = p.s === "Terminé";
          const doing = p.s === "En cours";
          return (
            <motion.div
              key={p.k}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 0.55, delay: 0.05 * idx, ease: [0.22, 1, 0.36, 1] }}
              className={cx(
                "relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4",
                doing && "ring-1 ring-sky-400/20",
              )}
            >
              <div className="flex items-start gap-3">
                <div className={cx("mt-0.5 grid h-9 w-9 place-items-center rounded-xl ring-1", done ? "bg-emerald-500/10 ring-emerald-400/20" : doing ? "bg-sky-500/10 ring-sky-400/20" : "bg-white/5 ring-white/10")}>
                  {done ? <Icon name="check" className="h-4 w-4 text-emerald-200" /> : <span className="text-xs font-semibold text-white/70">{idx + 1}</span>}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-sm font-semibold text-white">{p.k}</div>
                    <div className={cx("rounded-full px-2 py-1 text-[11px] ring-1", done ? "bg-emerald-500/10 text-emerald-200 ring-emerald-400/20" : doing ? "bg-sky-500/10 text-sky-200 ring-sky-400/20" : "bg-white/5 text-white/60 ring-white/10")}>
                      {p.s}
                    </div>
                  </div>
                  <div className="mt-1 text-xs leading-relaxed text-white/60">{p.d}</div>
                </div>
              </div>
              {doing && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(74,144,226,0) 0%, rgba(74,144,226,0.85) 40%, rgba(210,180,140,0.75) 60%, rgba(74,144,226,0) 100%)",
                  }}
                />
              )}
            </motion.div>
          );
        })}
      </div>
    </FancyCard>
  );
}

function ChantiersCard() {
  return (
    <FancyCard>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-white">Chantiers en focus</div>
          <div className="mt-1 text-xs text-white/60">Une lecture claire, même sur mobile</div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70">Tri: activité</div>
      </div>

      <div className="mt-5 grid gap-3">
        {mock.chantiers.map((c, i) => (
          <motion.div
            key={c.nom}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-90px" }}
            transition={{ duration: 0.55, delay: 0.04 * i, ease: [0.22, 1, 0.36, 1] }}
            className="group rounded-2xl border border-white/10 bg-white/[0.03] p-4"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="truncate text-sm font-semibold text-white">{c.nom}</div>
                  <div className="rounded-full bg-white/5 px-2 py-1 text-[11px] text-white/70 ring-1 ring-white/10">{c.etat}</div>
                </div>
                <div className="mt-1 text-xs text-white/55">{c.ville}</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="rounded-xl bg-white/5 px-3 py-2 text-xs text-white/70 ring-1 ring-white/10">{c.budget}</div>
                <div className={cx("rounded-xl px-3 py-2 text-xs ring-1", c.delta.startsWith("+") ? "bg-emerald-500/10 text-emerald-200 ring-emerald-400/20" : "bg-amber-500/10 text-amber-200 ring-amber-400/20")}>
                  {c.delta}
                </div>
              </div>
            </div>

            <div className="mt-4 grid gap-2">
              <div className="flex items-center justify-between text-xs">
                <div className="text-white/60">Progression</div>
                <div className="text-white/70">{c.progression}%</div>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-white/5 ring-1 ring-white/10">
                <motion.div
                  className="h-full rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${c.progression}%` }}
                  viewport={{ once: true, margin: "-90px" }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    background: `linear-gradient(90deg, ${palette.azure}, ${palette.sand})`,
                  }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </FancyCard>
  );
}

function ActivityCard() {
  return (
    <FancyCard>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-white">Activité récente</div>
          <div className="mt-1 text-xs text-white/60">Micro-signaux, décisions, export</div>
        </div>
        <div className="rounded-xl bg-white/5 p-2 ring-1 ring-white/10">
          <Icon name="spark" className="h-4 w-4 text-white/75" />
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        {mock.activite.map((a, i) => (
          <motion.div
            key={a.t + a.m}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-90px" }}
            transition={{ duration: 0.55, delay: 0.04 * i, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 h-2.5 w-2.5 shrink-0 rounded-full bg-sky-300/90 shadow-[0_0_0_6px_rgba(56,189,248,0.1)]" />
              <div className="min-w-0">
                <div className="text-xs text-white/50">{a.t}</div>
                <div className="mt-1 text-sm leading-relaxed text-white/75">{a.m}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </FancyCard>
  );
}

function Footer() {
  const links = [
    { label: "Mentions légales", href: "#" },
    { label: "Confidentialité", href: "#" },
    { label: "Sécurité", href: "#" },
    { label: "Carrières", href: "#" },
  ];

  const socials = [
    { label: "LinkedIn", href: "#" },
    { label: "GitHub", href: "#" },
    { label: "X", href: "#" },
  ];

  return (
    <footer className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
      <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-start">
        <div>
          <div className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/5 ring-1 ring-white/10">
              <Icon name="spark" className="h-5 w-5 text-white/80" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Chiffrage BTP — Démo UI</div>
              <div className="text-xs text-white/60">Expérience visuelle moderne, sans backend</div>
            </div>
          </div>
          <div className="mt-4 text-xs leading-relaxed text-white/60">
            Une interface pensée pour remplacer Excel par un cockpit fluide, coopératif et rassurant pour les équipes chantier.
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1">
          <div>
            <div className="text-xs font-medium uppercase tracking-[0.18em] text-white/50">Liens</div>
            <div className="mt-3 grid gap-2">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="group inline-flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/75 transition hover:bg-white/10"
                >
                  <span>{l.label}</span>
                  <span className="text-white/40 transition-transform group-hover:translate-x-0.5">
                    <Icon name="arrow" className="h-4 w-4" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-medium uppercase tracking-[0.18em] text-white/50">Réseaux</div>
            <div className="mt-3 grid gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="group inline-flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/75 transition hover:bg-white/10"
                >
                  <span>{s.label}</span>
                  <span className="text-white/40 transition-transform group-hover:translate-x-0.5">
                    <Icon name="arrow" className="h-4 w-4" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-4 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
        <div>© {new Date().getFullYear()} — Démo visuelle. Tous droits réservés.</div>
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-300/90" />
          <span>Statut: expérience fluide</span>
        </div>
      </div>
    </footer>
  );
}

export default function DashboardPage() {
  const reduce = useReducedMotion();
  const [active, setActive] = React.useState<NavKey>("vue");

  return (
    <div className="min-h-screen bg-[#070A12] text-white">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 opacity-90 [background:radial-gradient(1200px_circle_at_30%_-10%,rgba(74,144,226,0.22),transparent_55%),radial-gradient(900px_circle_at_90%_20%,rgba(53,94,59,0.18),transparent_60%),radial-gradient(900px_circle_at_50%_110%,rgba(210,180,140,0.14),transparent_60%)]" />
        <div className="absolute inset-0 opacity-60 [background:linear-gradient(180deg,rgba(255,255,255,0.06)_0%,transparent_30%,transparent_70%,rgba(255,255,255,0.05)_100%)]" />
        {!reduce && (
          <motion.div
            className="absolute -left-24 top-24 h-72 w-72 rounded-full blur-3xl"
            animate={{ x: [0, 40, -10, 0], y: [0, 22, -8, 0], opacity: [0.55, 0.7, 0.6, 0.55] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            style={{ background: "radial-gradient(circle, rgba(74,144,226,0.28), transparent 60%)" }}
          />
        )}
      </div>

      <div className="mx-auto max-w-[1200px] px-4 pb-24 pt-5 md:pb-12 md:pt-8">
        <header className="sticky top-0 z-30 -mx-4 mb-5 bg-[#070A12]/40 px-4 py-4 backdrop-blur-xl md:mb-7 md:rounded-3xl md:border md:border-white/10">
          <Topbar active={active} setActive={setActive} />
        </header>

        <div className="grid gap-5 md:grid-cols-[280px_1fr] md:items-start">
          <Sidebar active={active} setActive={setActive} />

          <main className="grid gap-5">
            <Hero active={active} />
            <KPIGrid />

            <div className="grid gap-5 xl:grid-cols-2">
              <ChartCard />
              <PipelineCard />
            </div>

            <div className="grid gap-5 xl:grid-cols-2">
              <ChantiersCard />
              <ActivityCard />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <FancyCard>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-white">Charte & cohérence</div>
                    <div className="mt-1 text-xs text-white/60">Palette BTP: acier, sable, pin, azur</div>
                  </div>
                  <div className="rounded-xl bg-white/5 p-2 ring-1 ring-white/10">
                    <Icon name="tag" className="h-4 w-4 text-white/75" />
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-5 gap-2">
                  {[palette.ink, palette.steel, palette.azure, palette.sand, palette.pine].map((c) => (
                    <div key={c} className="rounded-2xl border border-white/10 bg-white/5 p-2">
                      <div className="h-10 rounded-xl" style={{ background: c }} />
                      <div className="mt-2 truncate text-[11px] text-white/55">{c}</div>
                    </div>
                  ))}
                </div>
              </FancyCard>

              <FancyCard>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-white">Expérience coopérative</div>
                    <div className="mt-1 text-xs text-white/60">Prête pour les futures interactions multi-utilisateurs</div>
                  </div>
                  <div className="rounded-xl bg-white/5 p-2 ring-1 ring-white/10">
                    <Icon name="users" className="h-4 w-4 text-white/75" />
                  </div>
                </div>
                <div className="mt-5 grid gap-3">
                  {[
                    "Mode invité pour revue client, sans friction.",
                    "Verrouillage visuel des sections sensibles (RLS).",
                    "Timeline claire pour décisions et variantes.",
                  ].map((t, i) => (
                    <motion.div
                      key={t}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-90px" }}
                      transition={{ duration: 0.55, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 grid h-9 w-9 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10">
                          <Icon name="check" className="h-4 w-4 text-white/75" />
                        </div>
                        <div className="text-sm leading-relaxed text-white/75">{t}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </FancyCard>
            </div>

            <Footer />
          </main>
        </div>
      </div>

      <MobileDock active={active} setActive={setActive} />
    </div>
  );
}

