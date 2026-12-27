import MiseEnPage from "../../Commun/MiseEnPage";
import Intro from "./Intro";
import ChoixGuides from "./ChoixGuides";
import Equipe from "./Equipe";

function PageAPropos() {
    return (
        <MiseEnPage titre="À propos">
            <Intro />
            <ChoixGuides />
            <Equipe />
        </MiseEnPage>
    );
}

export default PageAPropos;
