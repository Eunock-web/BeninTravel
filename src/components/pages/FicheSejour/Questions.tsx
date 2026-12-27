import { ChevronDown } from "lucide-react";
import TexteAFournir from "../../Commun/TexteAFournir";
import type { Fiche } from "../../../data/fiches";

function Questions({ fiche }: { fiche: Fiche }) {
    return (
        <section className="fiche-bloc">
            <h2>Questions fréquentes</h2>
            <div className="questions">
                {fiche.questions.map(({ question, reponse }, index) => (
                    <details key={question} open={index === 0}>
                        <summary>{question}<ChevronDown size={20} /></summary>
                        <p><TexteAFournir texte={reponse} /></p>
                    </details>
                ))}
            </div>
        </section>
    );
}

export default Questions;
