import MiseEnPage from "../../Commun/MiseEnPage";
import Hero from "./Hero";
import Destinations from "./Destinations";
import Regions from "./Regions";
import Envies from "./Envies";

function Accueil() {
    return (
        <MiseEnPage>
            <Hero />
            <Destinations />
            <Regions />
            <Envies />
        </MiseEnPage>
    );
}

export default Accueil;
