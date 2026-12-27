import { Link } from "react-router-dom";
import Photo from "./Photo";

export type CarteDestinationProps = {
    nom: string;
    region: string;
    texte: string;
    photo: string;
    vers: string;
    /** Grande carte, mise en avant dans la grille. */
    vedette?: boolean;
};

function CarteDestination({ nom, region, texte, photo, vers, vedette = false }: CarteDestinationProps) {
    return (
        <Link to={vers} className={`carte ${vedette ? "carte-vedette" : "carte-compacte"}`}>
            <div className="carte-photo">
                <Photo legende={photo} />
            </div>
            <div className="carte-corps">
                <h3>{nom}</h3>
                <span className="legende carte-region">{region}</span>
                <p>{texte}</p>
            </div>
        </Link>
    );
}

export default CarteDestination;
