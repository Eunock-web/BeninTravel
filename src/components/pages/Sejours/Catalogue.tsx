import { useState } from "react";
import type { EnvieId } from "../../../data/envies";
import { sejours } from "../../../data/sejours";
import { useFiltresSejours } from "../../../hooks/useFiltresSejours";
import PanneauFiltres from "./PanneauFiltres";
import BarreResultats from "./BarreResultats";
import Grille from "./Grille";
import AucunSejour from "./AucunSejour";

function Catalogue({ envieInitiale }: { envieInitiale?: EnvieId }) {
    const recherche = useFiltresSejours(sejours, envieInitiale);
    const [filtresOuverts, setFiltresOuverts] = useState(false);
    const nombre = recherche.resultats.length;
    const texteResultats = `${nombre} ${nombre > 1 ? "séjours" : "séjour"}`;

    return (
        <div className="catalogue">
            <PanneauFiltres
                recherche={recherche}
                ouvert={filtresOuverts}
                texteResultats={texteResultats}
                onFermer={() => setFiltresOuverts(false)}
            />
            <div>
                <BarreResultats
                    recherche={recherche}
                    texteResultats={texteResultats}
                    onFiltrer={() => setFiltresOuverts(true)}
                />
                {nombre > 0 ? (
                    <Grille resultats={recherche.resultats} />
                ) : (
                    <AucunSejour onEffacer={recherche.effacer} />
                )}
            </div>
        </div>
    );
}

export default Catalogue;
