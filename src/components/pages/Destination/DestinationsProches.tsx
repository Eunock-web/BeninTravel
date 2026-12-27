import CarteDestination from "../../Commun/CarteDestination";
import EnteteSection from "../../Commun/EnteteSection";
import type { Destination } from "../../../data/destinations";

function DestinationsProches({ destination }: { destination: Destination }) {
    return (
        <section className="section section-suite">
            <div className="conteneur">
                <EnteteSection titre="Destinations proches" />
                <div className="grille-cartes">
                    {destination.proches.map((proche) => <CarteDestination key={proche.nom} {...proche} />)}
                </div>
            </div>
        </section>
    );
}

export default DestinationsProches;
