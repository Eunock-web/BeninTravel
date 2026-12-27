import { BookOpen, Languages, MapPin, Wallet } from "lucide-react";
import AFournir from "../../Commun/AFournir";

const questions = [
    { question: "Quel est son lien avec la région\u00a0?", Icone: MapPin },
    { question: "Quelle est sa formation\u00a0?", Icone: BookOpen },
    { question: "Quelles langues parle-t-il\u00a0?", Icone: Languages },
    { question: "Comment est-il rémunéré\u00a0?", Icone: Wallet },
];

function ChoixGuides() {
    return (
        <section className="section section-douce">
            <div className="conteneur conseils">
                <div className="texte">
                    <h2>Comment nous choisissons les guides</h2>
                    <p className="text-encre-douce">Quatre questions auxquelles nous répondons pour chaque guide.</p>
                </div>
                <ul>
                    {questions.map(({ question, Icone }) => (
                        <li key={question}>
                            <Icone size={24} />
                            <span><b>{question}</b><br /><AFournir /></span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default ChoixGuides;
