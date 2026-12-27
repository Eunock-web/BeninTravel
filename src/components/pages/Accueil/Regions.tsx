import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, ChevronRight } from "lucide-react";
import CarteBenin from "../../Commun/CarteBenin";
import Forme from "../../Commun/Forme";
import { regions } from "../../../data/regions";
import type { RegionId } from "../../../data/regions";

const choix: { id: RegionId | "tout"; nom: string }[] = [{ id: "tout", nom: "Tout" }, ...regions];

/** Sur mobile, une seule région est ouverte au départ pour garder une page courte. */
const choixInitial = (): RegionId | "tout" => (window.matchMedia("(max-width: 767px)").matches ? "sud" : "tout");

function Regions() {
    const [choisie, setChoisie] = useState(choixInitial);
    const visibles = regions.filter(({ id }) => choisie === "tout" || choisie === id);

    return (
        <section className="section section-douce" id="carte">
            <div className="conteneur regions">
                <div className="regions-carte">
                    <CarteBenin actives={visibles.map(({ id }) => id)} />
                </div>

                <div>
                    <h2>Du littoral aux monts de l’Atacora</h2>
                    <p className="mt-4 mb-6 text-encre-douce">Choisissez une région pour voir ses lieux sur la carte.</p>

                    <div className="puces" role="group" aria-label="Région">
                        {choix.map(({ id, nom }) => (
                            <button
                                key={id}
                                className="puce"
                                type="button"
                                aria-pressed={choisie === id}
                                onClick={() => setChoisie(id)}
                            >
                                {choisie === id && <Check size={20} />}
                                {nom}
                            </button>
                        ))}
                    </div>

                    {visibles.map(({ id, nom, forme, lieux }) => (
                        <div key={id}>
                            <div className="region-titre">
                                <Forme nom={forme} taille={44} />
                                <h3>{nom}</h3>
                            </div>
                            <ul>
                                {lieux.map((lieu) => (
                                    <li key={lieu.numero} className="max-w-none">
                                        <Link className="lieu" to={lieu.page ?? "#carte"}>
                                            <span className="lieu-numero">{lieu.numero}</span>
                                            <b>{lieu.nom}</b>
                                            <span className="lieu-texte">{lieu.texte}</span>
                                            <ChevronRight size={20} />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Regions;
