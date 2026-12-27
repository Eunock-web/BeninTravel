import MiseEnPage from "../../Commun/MiseEnPage";
import { pages } from "../../../data/pages";
import Intro from "./Intro";
import ChoixGuides from "./ChoixGuides";
import Equipe from "./Equipe";
import Contact from "./Contact";

function PageAPropos() {
    return (
        <MiseEnPage page={pages.aPropos}>
            <Intro />
            <ChoixGuides />
            <Equipe />
            <Contact />
        </MiseEnPage>
    );
}

export default PageAPropos;
