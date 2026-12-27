import CarteDestination from "../../Commun/CarteDestination";
import type { CarteDestinationProps } from "../../Commun/CarteDestination";
import EnteteSection from "../../Commun/EnteteSection";

const destinations: CarteDestinationProps[] = [
    {
        nom: "Ganvié",
        region: "Région sud",
        texte: "Sur le lac Nokoué, les maisons se dressent sur pilotis et l’on se déplace en pirogue.",
        photo: "pirogues à Ganvié, matin",
        vers: "#carte",
        vedette: true,
    },
    {
        nom: "Ouidah",
        region: "Région sud",
        texte: "Une ville de mémoire face à l’Atlantique.",
        photo: "Porte du Non-Retour, Ouidah",
        vers: "/destinations/ouidah",
    },
    {
        nom: "Abomey",
        region: "Région centre",
        texte: "Les palais des rois du Danxomè.",
        photo: "palais royaux d’Abomey",
        vers: "#carte",
    },
    {
        nom: "Koutammakou",
        region: "Région nord",
        texte: "Le pays des Tata Somba.",
        photo: "Tata Somba, Koutammakou",
        vers: "#carte",
    },
    {
        nom: "Porto-Novo",
        region: "Région sud",
        texte: "La capitale et ses façades colorées.",
        photo: "façade afro-brésilienne, Porto-Novo",
        vers: "#carte",
    },
];

function Destinations() {
    return (
        <section className="section" id="destinations">
            <div className="conteneur">
                <EnteteSection
                    titre="Cinq lieux pour commencer"
                    chapo="Un lac habité, une ville de mémoire, un royaume, des maisons de terre et une capitale."
                />
                <div className="destinations">
                    {destinations.map((destination) => (
                        <CarteDestination key={destination.nom} {...destination} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Destinations;
