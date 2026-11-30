import Link from "next/link";
import { projets, totaux, mmad, pct, clients, ouvriers } from "@/lib/data";
import { Barre, EnTete, Groupe, Kpi, Pastille } from "@/components/ui";

export default function TableauDeBord() {
  const lignes = projets.map((p) => ({ p, t: totaux(p) }));
  const ca = lignes.reduce((s, x) => s + x.t.caVendu, 0);
  const encaisse = lignes.reduce((s, x) => s + x.t.encaisse, 0);
  const reel = lignes.reduce((s, x) => s + x.t.reel, 0);
  const prevu = lignes.reduce((s, x) => s + x.t.prevuADate, 0);
  const budget = lignes.reduce((s, x) => s + x.t.budget, 0);
  const investi = lignes.reduce((s, x) => s + x.t.investi, 0);
  const presentsHier = ouvriers.filter((o) => o.presences[o.presences.length - 1] === "P").length;
  const aRelancer = clients.filter((c) => c.etape === "Option" || c.etape === "Réservé");
  const alertes = lignes.filter((x) => x.t.trajectoire !== "ok");

  return (
    <>
      <EnTete titre="Bonjour, voici vos" accent="projets" surtitre="Vendredi 27 novembre 2026 · chiffres d'exemple"
        sousTitre="Trois programmes en cours à Casablanca. Commencez par ce qui demande votre attention aujourd'hui." />

      {/* 1. Ce qui demande une action */}
      <section className="carte p-6 sm:p-7 mb-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="min-w-0">
          <div className="etiquette text-sable/80 mb-3">À traiter aujourd'hui</div>
          <ul className="flex flex-col gap-3">
            {alertes.map(({ p, t }) => (
              <li key={p.id} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <Pastille t={t.trajectoire} />
                <Link href={`/projets/${p.id}`} className="font-titre text-[22px] hover:text-sable">{p.nom}</Link>
                <span className="text-gris text-[13px]">
                  {p.avancementPrevu - p.avancement} pts de retard · dépenses {t.ecart >= 0 ? "+" : ""}{(t.ecart * 100).toFixed(1).replace(".", ",")} % au prévu
                </span>
              </li>
            ))}
            <li className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sable/30 bg-sable/10 px-3 py-1 text-[11px] font-medium text-sable">Ventes</span>
              <Link href="/ventes" className="font-titre text-[22px] hover:text-sable">{aRelancer.length} clients à relancer</Link>
              <span className="text-gris text-[13px]">options et réservations en cours</span>
            </li>
          </ul>
        </div>
        <div className="sous-carte p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="etiquette mb-2">Synthèse IA · 6 h 00</div>
            <p className="font-titre text-[21px] leading-snug">CFC 2 Bureaux dérive sur le gros œuvre. Oasis 2 garde 6 points de retard. CFC 2 Résidentiel avance comme prévu.</p>
          </div>
          <Link href="/synthese" className="btn-primaire self-start">Lire la synthèse</Link>
        </div>
      </section>

      {/* 2. Chiffres regroupés par sujet */}
      <div className="grid gap-6 md:grid-cols-3 mb-12">
        <Groupe titre="Ventes">
          <div className="flex flex-col gap-5">
            <Kpi grand label="Vendu et réservé" valeur={mmad(ca)} />
            <Kpi label="Encaissé" valeur={mmad(encaisse)} detail={`${pct(encaisse / ca)} du vendu`} />
          </div>
        </Groupe>
        <Groupe titre="Argent">
          <div className="flex flex-col gap-5">
            <Kpi grand label="Dépensé à date" valeur={mmad(reel)} detail={`prévu ${mmad(prevu)} · budget ${mmad(budget)}`} />
            <Kpi label="Investi" valeur={mmad(investi)} detail="apports et crédits" />
          </div>
        </Groupe>
        <Groupe titre="Chantiers">
          <div className="flex flex-col gap-5">
            <Kpi grand label="Ouvriers présents hier" valeur={`${presentsHier} / ${ouvriers.length}`} />
            <Kpi label="Programmes en travaux" valeur="3" detail="livraisons de T3 2027 à T4 2028" />
          </div>
        </Groupe>
      </div>

      {/* 3. Programmes */}
      <div className="flex items-end justify-between mb-5">
        <h2 className="text-[34px]">Les <em>programmes</em></h2>
        <Link href="/projets" className="etiquette text-sable hover:text-creme">Tous les projets →</Link>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {lignes.map(({ p, t }) => (
          <Link key={p.id} href={`/projets/${p.id}`} className="carte p-6 flex flex-col gap-5 hover:border-sable/40 transition-colors min-w-0">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="etiquette mb-1.5">{p.usage} · {p.quartier.replace(", Casablanca", "")}</div>
                <h3 className="text-[30px] leading-none">{p.nom}</h3>
              </div>
            </div>
            <Pastille t={t.trajectoire} />
            <div className="flex flex-col gap-4">
              <Ligne titre="Travaux" valeur={`${p.avancement} %`} detail={`prévu ${p.avancementPrevu} %`}>
                <Barre valeur={p.avancement} repere={p.avancementPrevu} />
              </Ligne>
              <Ligne titre="Ventes" valeur={pct(t.pctVendu)} detail={`${t.nbVendus} / ${t.nbLots} lots`}>
                <Barre valeur={t.pctVendu * 100} couleur="bg-sable/60" />
              </Ligne>
              <Ligne titre="Budget" valeur={mmad(t.reel)} detail={`sur ${mmad(t.budget)}`}>
                <Barre valeur={(t.reel / t.budget) * 100} repere={Math.round((t.prevuADate / t.budget) * 100)} couleur={t.ecart > 0.06 ? "bg-derive" : t.ecart > 0.02 ? "bg-attention" : "bg-ok"} />
              </Ligne>
            </div>
            <div className="text-[11.5px] text-gris border-t border-ligne pt-4 mt-auto">Livraison {p.livraisonPrevue} · {p.chefChantier}</div>
          </Link>
        ))}
      </div>
      <p className="text-[11.5px] text-pale mt-6">Le trait clair sur chaque barre marque le niveau prévu à date.</p>
    </>
  );
}

function Ligne({ titre, valeur, detail, children }: { titre: string; valeur: string; detail: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 mb-2 text-[13px]">
        <span className="text-gris">{titre}</span>
        <span className="num"><span className="text-creme font-medium">{valeur}</span> <span className="text-pale">{detail}</span></span>
      </div>
      {children}
    </div>
  );
}
