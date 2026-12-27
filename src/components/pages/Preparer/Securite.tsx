import { CONSEILS_AUX_VOYAGEURS } from "../../../data/liens";
import Rubrique from "./Rubrique";

const points = ["Zones concernées", "Numéros d’urgence", "Ambassades et consulats", "Conseils sur place"];

function Securite() {
    return (
        <Rubrique id="securite" piste="ministères des Affaires étrangères" points={points}>
            <p>
                La situation varie d’une région à l’autre, et le nord fait l’objet d’avis officiels.{" "}
                <a href={CONSEILS_AUX_VOYAGEURS}>Lisez la fiche de France Diplomatie</a> avant de réserver, puis juste
                avant de partir.
            </p>
        </Rubrique>
    );
}

export default Securite;
