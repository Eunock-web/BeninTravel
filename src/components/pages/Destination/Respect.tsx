import { Check } from "lucide-react";
import type { Destination } from "../../../data/destinations";

function Respect({ destination }: { destination: Destination }) {
    return (
        <section className="section section-douce">
            <div className="conteneur conseils">
                <h2>Visiter avec respect</h2>
                <ul>
                    {destination.respect.map(({ titre, texte }) => (
                        <li key={titre}>
                            <Check size={24} />
                            <span><b>{titre}</b><br />{texte}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default Respect;
