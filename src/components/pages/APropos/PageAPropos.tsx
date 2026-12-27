import MiseEnPage from "../../Commun/MiseEnPage";
import Intro from "./Intro";
import ChoixGuides from "./ChoixGuides";
import Equipe from "./Equipe";
import Contact from "./Contact";

function PageAPropos() {
    return (
        <MiseEnPage titre="À propos">
            <Intro />
            <ChoixGuides />
            <Equipe />
            <Contact />
        </MiseEnPage>
    );
}

export default PageAPropos;
