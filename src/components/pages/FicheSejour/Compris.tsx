import { Check, X } from "lucide-react";
import AFournir from "../../Commun/AFournir";
import type { Fiche } from "../../../data/fiches";

function Compris({ fiche }: { fiche: Fiche }) {
    return (
        <section className="fiche-bloc">
            <h2>Ce qui est compris</h2>
            <div className="compris">
                <div>
                    <h3 className="mb-2">Inclus</h3>
                    <ul>
                        {fiche.inclus.map((element) => (
                            <li key={element}><Check size={20} className="text-lagune" />{element}</li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h3 className="mb-2">Non inclus</h3>
                    <ul>
                        {fiche.nonInclus?.map((element) => (
                            <li key={element}><X size={20} className="text-encre-douce" />{element}</li>
                        )) ?? (
                            <li><X size={20} className="text-encre-douce" /><span>Liste <AFournir /></span></li>
                        )}
                    </ul>
                </div>
            </div>
        </section>
    );
}

export default Compris;
