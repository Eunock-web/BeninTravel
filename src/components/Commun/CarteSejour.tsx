import { Link } from "react-router-dom";
import { Clock, MapPin, Star } from "lucide-react";
import AFournir from "./AFournir";
import Photo from "./Photo";
import { estDetaille } from "../../data/sejours";
import type { Sejour } from "../../data/sejours";
import { formatEuros, formatFCFA } from "../../utils/prix";

function CarteSejour({ sejour }: { sejour: Sejour }) {
    const { id, titre, lieux, photo, prix, jours, note } = sejour;

    return (
        <Link to={estDetaille(sejour) ? `/sejours/${id}` : "/sejours"} className="carte carte-sejour">
            <div className="carte-photo">
                <Photo legende={photo} />
            </div>
            <div className="carte-corps">
                <h3>{titre}</h3>
                <span className="ligne-icone text-encre-douce"><MapPin size={20} />{lieux}</span>
                <span className="ligne-icone text-encre-douce">
                    <Clock size={20} />
                    {jours ? `${jours}\u00a0jours` : <>Durée <AFournir /></>}
                </span>
                <span className="ligne-icone">
                    <Star size={18} className="fill-mais text-mais" />
                    {note ? `${note.valeur.toLocaleString("fr-FR")}/5 (${note.avis}\u00a0avis)` : <>Note <AFournir /></>}
                </span>
                <div className="carte-prix">
                    {prix ? (
                        <>
                            <strong>{formatFCFA(prix)}</strong>
                            <span className="legende">par personne, environ {formatEuros(prix)}</span>
                        </>
                    ) : (
                        <>
                            <span className="pb-1">Prix <AFournir /></span>
                            <span className="legende">par personne, en FCFA et en euros</span>
                        </>
                    )}
                </div>
            </div>
        </Link>
    );
}

export default CarteSejour;
