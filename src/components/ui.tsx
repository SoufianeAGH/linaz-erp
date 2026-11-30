import type { Trajectoire, StatutLot } from "@/lib/data";

export function Pastille({ t }: { t: Trajectoire }) {
  const map = {
    ok: { c: "bg-ok/10 text-ok border-ok/30", l: "Sur la bonne voie" },
    attention: { c: "bg-attention/10 text-attention border-attention/30", l: "À surveiller" },
    derive: { c: "bg-derive/10 text-derive border-derive/30", l: "En dérive" },
  }[t];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium whitespace-nowrap ${map.c}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {map.l}
    </span>
  );
}

export const couleurStatut: Record<StatutLot, string> = {
  disponible: "bg-white/[0.04] border-ligne text-creme hover:border-sable/50",
  option: "bg-attention/15 border-attention/50 text-creme",
  reserve: "bg-sable/25 border-sable/50 text-creme",
  vendu: "bg-bordeaux border-bordeaux text-creme",
};
export const libelleStatut: Record<StatutLot, string> = {
  disponible: "Disponible",
  option: "En option",
  reserve: "Réservé",
  vendu: "Vendu",
};

export function Barre({ valeur, repere, couleur = "bg-sable" }: { valeur: number; repere?: number; couleur?: string }) {
  return (
    <div className="relative h-1.5 w-full rounded-full bg-white/[0.08]">
      <div className={`h-1.5 rounded-full ${couleur}`} style={{ width: `${Math.min(100, valeur)}%` }} />
      {repere !== undefined && (
        <div className="absolute -top-1 h-3.5 w-0.5 rounded bg-creme/80" style={{ left: `${Math.min(100, repere)}%` }} title={`Prévu : ${repere} %`} />
      )}
    </div>
  );
}

/** Titre de page : surtitre, titre avec un mot en italique sable, sous-titre et actions. */
export function EnTete({ titre, accent, surtitre, sousTitre, children }: { titre: string; accent?: string; surtitre?: string; sousTitre?: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
      <div className="min-w-0">
        <div className="etiquette text-sable/70 mb-3">{surtitre ?? "Linaz Living · Pilotage"}</div>
        <h1 className="text-[40px] sm:text-[52px] leading-[1.02]">
          {titre} {accent && <em>{accent}</em>}
        </h1>
        {sousTitre && <p className="mt-3 text-gris max-w-2xl leading-relaxed">{sousTitre}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-3">{children}</div>}
    </div>
  );
}

export function Kpi({ label, valeur, detail, grand }: { label: string; valeur: string; detail?: string; grand?: boolean }) {
  return (
    <div className="min-w-0">
      <div className="etiquette">{label}</div>
      <div className={`mt-1.5 font-titre num text-creme leading-none ${grand ? "text-[38px]" : "text-[30px]"}`}>{valeur}</div>
      {detail && <div className="text-[11.5px] text-gris mt-1.5">{detail}</div>}
    </div>
  );
}

/** Groupe de chiffres liés, dans un même panneau de verre. */
export function Groupe({ titre, children, className = "" }: { titre: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`carte p-5 sm:p-6 min-w-0 ${className}`}>
      <div className="etiquette text-sable/80 mb-4">{titre}</div>
      {children}
    </section>
  );
}
