import MiseEnPage from "../../Commun/MiseEnPage";
import Hero from "./Hero";
import Destinations from "./Destinations";
import Regions from "./Regions";

function Accueil() {
    return (
        <MiseEnPage>
            <Hero />
            <Destinations />
            <Regions />
        </MiseEnPage>
    );
}

export default Accueil;
