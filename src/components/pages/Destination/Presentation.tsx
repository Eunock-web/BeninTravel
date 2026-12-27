import FilAriane from "../../Commun/FilAriane";
import Photo from "../../Commun/Photo";
import type { Destination } from "../../../data/destinations";

function Presentation({ destination }: { destination: Destination }) {
    return (
        <>
            <div className="conteneur pt-4">
                <FilAriane
                    parents={[{ texte: "Accueil", vers: "/" }, { texte: "Destinations", vers: "/#destinations" }]}
                    page={destination.nom}
                />
                <div className="flex flex-col gap-4 pt-4 pb-10">
                    <h1>{destination.nom}</h1>
                    <p className="max-w-[52ch]">{destination.accroche}</p>
                </div>
            </div>
            <div className="mx-auto max-w-[1440px]">
                <Photo legende={destination.photo} className="aspect-[9/4] min-h-[320px]" />
            </div>
        </>
    );
}

export default Presentation;
