import { SlidersHorizontal, X } from "lucide-react";
import Liste from "../../Commun/Liste";
import type { FiltresSejours, Tri } from "../../../hooks/useFiltresSejours";

const tris: { id: Tri; texte: string }[] = [
    { id: "choix", texte: "Nos choix" },
    { id: "prix", texte: "Prix croissant" },
    { id: "duree", texte: "Durée" },
    { id: "note", texte: "Note" },
];

type BarreResultatsProps = {
    recherche: FiltresSejours;
    texteResultats: string;
    onFiltrer: () => void;
};

/** Nombre de séjours, tri et filtres actifs. */
function BarreResultats({ recherche, texteResultats, onFiltrer }: BarreResultatsProps) {
    const { tri, setTri, actifs, effacer } = recherche;

    return (
        <>
            <div className="catalogue-barre">
                <p aria-live="polite" className="font-semibold">{texteResultats}</p>
                <div className="flex flex-wrap items-center gap-3">
                    <button className="btn btn-contour ouvrir-filtres" type="button" onClick={onFiltrer}>
                        <SlidersHorizontal size={20} />
                        {actifs.length > 0 ? `Filtrer (${actifs.length})` : "Filtrer"}
                    </button>
                    <div className="tri">
                        <label htmlFor="tri">Trier par</label>
                        <div className="champ">
                            <Liste id="tri" aria-label="Trier par" value={tri} onChange={(e) => setTri(e.target.value as Tri)}>
                                {tris.map(({ id, texte }) => <option key={id} value={id}>{texte}</option>)}
                            </Liste>
                        </div>
                    </div>
                </div>
            </div>

            {actifs.length > 0 && (
                <div className="puces mb-6">
                    {actifs.map(({ texte, retirer }) => (
                        <button
                            key={texte}
                            className="puce"
                            type="button"
                            aria-pressed="true"
                            aria-label={`Retirer le filtre ${texte}`}
                            onClick={retirer}
                        >
                            {texte}
                            <X size={20} />
                        </button>
                    ))}
                    <button className="btn btn-lien min-h-[44px]" type="button" onClick={effacer}>Tout effacer</button>
                </div>
            )}
        </>
    );
}

export default BarreResultats;
