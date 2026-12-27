import { X } from "lucide-react";
import Liste from "../../Commun/Liste";
import { envies } from "../../../data/envies";
import { regions } from "../../../data/regions";
import { listes } from "../../../hooks/useFiltresSejours";
import type { FiltresSejours } from "../../../hooks/useFiltresSejours";

type PanneauFiltresProps = {
    recherche: FiltresSejours;
    /** Sur mobile, le panneau s'ouvre en plein écran. */
    ouvert: boolean;
    texteResultats: string;
    onFermer: () => void;
};

function PanneauFiltres({ recherche, ouvert, texteResultats, onFermer }: PanneauFiltresProps) {
    const { filtres, resultats, basculerRegion, basculerEnvie, choisir, effacer } = recherche;

    return (
        <section className={`filtres ${ouvert ? "filtres-ouverts" : ""}`} aria-label="Filtres">
            <div className="filtres-tete">
                <h2 className="text-[22px]">Filtres</h2>
                <button className="btn btn-lien" type="button" onClick={onFermer}><X size={20} />Fermer</button>
            </div>

            <fieldset>
                <legend>Région</legend>
                {regions.map(({ id, nom }) => (
                    <label key={id} className="case">
                        <input type="checkbox" checked={filtres.regions.includes(id)} onChange={() => basculerRegion(id)} />
                        {nom}
                    </label>
                ))}
            </fieldset>

            <fieldset>
                <legend>Envie</legend>
                {envies.map(({ id, nom }) => (
                    <label key={id} className="case">
                        <input type="checkbox" checked={filtres.envies.includes(id)} onChange={() => basculerEnvie(id)} />
                        {nom}
                    </label>
                ))}
            </fieldset>

            {listes.map(({ id, titre, options }) => (
                <div key={id} className="champ">
                    <label htmlFor={id}>{titre}</label>
                    <Liste id={id} value={filtres[id]} onChange={(e) => choisir(id, e.target.value)}>
                        {options.map(({ valeur, texte }) => <option key={valeur} value={valeur}>{texte}</option>)}
                    </Liste>
                </div>
            ))}

            <div className="filtres-pied">
                <button className="btn btn-contour" type="button" onClick={effacer}>Effacer</button>
                <button className="btn btn-plein" type="button" onClick={onFermer}>
                    {resultats.length > 0 ? `Voir ${texteResultats}` : "Aucun séjour"}
                </button>
            </div>
        </section>
    );
}

export default PanneauFiltres;
