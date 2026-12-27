import { Clock, Images, MapPin, Star, Users } from "lucide-react";
import FilAriane from "../../Commun/FilAriane";
import Photo from "../../Commun/Photo";
import type { SejourDetaille } from "../../../data/sejours";

function Presentation({ sejour }: { sejour: SejourDetaille }) {
    const { titre, note, jours, lieux, voyageursMax, fiche } = sejour;

    return (
        <>
            <FilAriane
                parents={[{ texte: "Accueil", vers: "/" }, { texte: "Séjours", vers: "/sejours" }]}
                page={titre}
            />
            <div className="flex flex-col gap-5 pt-4 pb-8">
                <h1 className="max-w-[18ch]">{titre}</h1>
                <div className="fiche-infos">
                    <span className="ligne-icone">
                        <Star size={20} className="fill-mais text-mais" />
                        <span>
                            <b className="font-semibold">{note.valeur.toLocaleString("fr-FR")}/5</b> pour {note.avis}&nbsp;avis
                        </span>
                    </span>
                    <span className="ligne-icone"><Clock size={20} />{jours} jours</span>
                    <span className="ligne-icone"><MapPin size={20} />{lieux}</span>
                    <span className="ligne-icone"><Users size={20} />{voyageursMax}&nbsp;voyageurs maximum</span>
                </div>
            </div>
            <div className="galerie">
                {fiche.galerie.map((photo) => <Photo key={photo} legende={photo} />)}
                <button className="btn btn-contour" type="button" aria-disabled="true" title="Photos à venir">
                    <Images size={20} />
                    Voir les photos
                </button>
            </div>
        </>
    );
}

export default Presentation;
