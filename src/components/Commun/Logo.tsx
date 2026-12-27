import { Link } from "react-router-dom";
import Forme from "./Forme";

/** `clair` : version blanche, pour les fonds verts. */
function Logo({ vers, clair = false }: { vers: string; clair?: boolean }) {
    return (
        <Link to={vers} className={`logo ${clair ? "text-white" : "text-encre"}`}>
            <Forme nom={clair ? "pirogue-claire" : "pirogue"} taille={36} />
            <span>BeninTravel</span>
        </Link>
    );
}

export default Logo;
