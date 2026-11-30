"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

// Navigation regroupée par usage : piloter, vendre, construire, données.
const groupes = [
  { titre: "Piloter", liens: [{ href: "/", label: "Tableau de bord" }, { href: "/synthese", label: "Synthèse IA" }, { href: "/couts", label: "Coûts et investissement" }] },
  { titre: "Vendre", liens: [{ href: "/projets", label: "Projets et lots" }, { href: "/ventes", label: "Ventes et clients" }] },
  { titre: "Construire", liens: [{ href: "/chantier", label: "App chantier" }, { href: "/pointage", label: "Pointage RH" }] },
  { titre: "Données", liens: [{ href: "/import", label: "Import Google Sheets" }] },
];

export function Nav() {
  const path = usePathname();
  const [ouvert, setOuvert] = useState(false);
  const actif = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  return (
    <>
      <header className="lg:hidden sticky top-3 z-30 mx-3 mt-3 flex items-center justify-between verre-fort rounded-full px-5 py-3">
        <Logo />
        <button className="text-xs uppercase tracking-[0.2em] text-sable" onClick={() => setOuvert(!ouvert)} aria-expanded={ouvert}>
          {ouvert ? "Fermer" : "Menu"}
        </button>
      </header>
      <aside className={`${ouvert ? "block" : "hidden"} lg:block fixed lg:top-4 lg:bottom-4 lg:left-4 inset-x-3 top-20 lg:inset-x-auto lg:w-[264px] z-20 verre-fort rounded-xl2 overflow-y-auto`}>
        <div className="hidden lg:block px-7 pt-8 pb-7 border-b border-ligne">
          <Logo />
        </div>
        <nav className="flex flex-col gap-5 px-4 py-5">
          {groupes.map((g) => (
            <div key={g.titre} className="flex flex-col gap-0.5">
              <div className="etiquette px-3 pb-1.5">{g.titre}</div>
              {g.liens.map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setOuvert(false)}
                  className={`rounded-full px-3.5 py-2 text-[13px] transition-colors ${actif(l.href) ? "bg-sable text-profond font-semibold" : "text-creme/85 hover:bg-white/[0.06]"}`}>
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div className="mx-4 mb-5 sous-carte px-4 py-3 text-[11px] text-gris leading-relaxed">
          <div className="text-creme font-medium">Direction générale</div>
          Prototype · données d'exemple
        </div>
      </aside>
    </>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="font-titre italic text-[24px] leading-none text-sable whitespace-nowrap">Linaz<span className="not-italic text-creme"> Living</span></div>
      <div className="h-6 w-px bg-ligne" />
      <div className="text-[9.5px] uppercase tracking-[0.22em] text-gris leading-tight">Espace<br />pilotage</div>
    </div>
  );
}
