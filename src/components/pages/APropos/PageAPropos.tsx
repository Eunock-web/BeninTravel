import MiseEnPage from "../../Commun/MiseEnPage";
import Intro from "./Intro";
import ChoixGuides from "./ChoixGuides";

function PageAPropos() {
    return (
        <MiseEnPage titre="À propos">
            <Intro />
            <ChoixGuides />
        </MiseEnPage>
    );
}

export default PageAPropos;
