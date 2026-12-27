import Forme from "../../Commun/Forme";

function AucunSejour({ onEffacer }: { onEffacer: () => void }) {
    return (
        <div className="encadre">
            <Forme nom="pirogue" taille={96} />
            <h2 className="text-[28px]">Aucun séjour pour ces critères</h2>
            <p>Élargissez les dates ou le budget, ou retirez un filtre.</p>
            <button className="btn btn-contour" type="button" onClick={onEffacer}>Effacer les filtres</button>
        </div>
    );
}

export default AucunSejour;
