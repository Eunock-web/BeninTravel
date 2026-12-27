import AFournir from "../../Commun/AFournir";
import type { Fiche } from "../../../data/fiches";

function Annulation({ fiche }: { fiche: Fiche }) {
    return (
        <section className="fiche-bloc">
            <h2>Annulation</h2>
            <p>{fiche.annulation ?? <>Conditions et délais de remboursement <AFournir /></>}</p>
        </section>
    );
}

export default Annulation;
