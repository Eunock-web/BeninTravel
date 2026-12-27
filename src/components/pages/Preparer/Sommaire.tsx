import { Link } from "react-router-dom";
import { rubriques } from "../../../data/rubriques";

function Sommaire() {
    return (
        <nav className="sommaire" aria-label="Sommaire">
            <h2 className="mb-2 text-[22px]">Sommaire</h2>
            <ul>
                {rubriques.map(({ id, nom, Icone }) => (
                    <li key={id} className="max-w-none">
                        <Link to={`#${id}`}><Icone size={20} />{nom}</Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default Sommaire;
