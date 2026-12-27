import AFournir from "../../Commun/AFournir";
import type { Fiche } from "../../../data/fiches";

function Programme({ fiche }: { fiche: Fiche }) {
    return (
        <section className="fiche-bloc">
            <h2>Programme jour par jour</h2>
            <ol className="programme">
                {fiche.programme.map(({ lieux, details }, index) => (
                    <li key={index}>
                        <b>Jour {index + 1}</b>
                        <div className="flex flex-col items-start gap-2">
                            <span>{lieux}</span>
                            {details ? <span>{details}</span> : <AFournir>Programme détaillé à fournir</AFournir>}
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
}

export default Programme;
