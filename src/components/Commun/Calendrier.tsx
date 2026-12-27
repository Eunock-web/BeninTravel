import IconeClimat from "./IconeClimat";
import { fetes, mois, saisons } from "../../data/saisons";
import type { Climat } from "../../data/saisons";

const semestres = [mois.slice(0, 6), mois.slice(6)];

const climatDuMois = (zone: "Sud" | "Nord", numero: number): Climat =>
    saisons
        .find((saison) => saison.zone === zone)
        ?.periodes.find(({ debut, fin }) => numero >= debut && numero <= fin)?.climat ?? "sec";

/** Tableau des saisons, mois par mois, au sud et au nord. */
function Calendrier() {
    return (
        <div className="calendrier">
            <div className="mb-5 flex gap-6">
                <span className="ligne-icone"><span className="saison saison-sec"><IconeClimat climat="sec" /></span>Sec</span>
                <span className="ligne-icone"><span className="saison saison-pluies"><IconeClimat climat="pluies" /></span>Pluies</span>
            </div>

            <div className="flex gap-5">
                {semestres.map((noms, semestre) => (
                    <div key={semestre} className="min-w-0 flex-1">
                        <div className="calendrier-ligne pb-1.5 text-[14px] font-semibold">
                            <span>Mois</span>
                            <span className="text-center">Sud</span>
                            <span className="text-center">Nord</span>
                        </div>
                        <ul>
                            {noms.map((nom, index) => (
                                <li key={nom} className="calendrier-ligne max-w-none py-0.5">
                                    <span className="font-medium">{nom}</span>
                                    {(["Sud", "Nord"] as const).map((zone) => {
                                        const climat = climatDuMois(zone, semestre * 6 + index + 1);
                                        return (
                                            <span
                                                key={zone}
                                                role="img"
                                                aria-label={`${zone} : ${climat}`}
                                                className={`saison saison-${climat}`}
                                            >
                                                <IconeClimat climat={climat} />
                                            </span>
                                        );
                                    })}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <ul className="mt-6 flex flex-col gap-2">
                {fetes.map(({ mois: moisFete, texte }) => (
                    <li key={moisFete} className="text-[16px] leading-[1.45]">
                        <b className="font-semibold text-laterite">{moisFete}.</b> {texte}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Calendrier;
