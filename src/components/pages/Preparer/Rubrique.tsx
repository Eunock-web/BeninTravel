import type { ReactNode } from "react";
import AFournir from "../../Commun/AFournir";
import { rubriques } from "../../../data/rubriques";

type RubriqueProps = {
    /** Identifiant de la rubrique, voir rubriques.ts */
    id: string;
    /** Organismes chez qui chercher la source officielle. */
    piste: string;
    /** Points à compléter par l'équipe. */
    points?: string[];
    children: ReactNode;
};

/** Structure commune aux rubriques du guide : titre, source, contenu, points à connaître. */
function Rubrique({ id, piste, points = [], children }: RubriqueProps) {
    return (
        <section className="rubrique" id={id}>
            <h2>{rubriques.find((rubrique) => rubrique.id === id)?.nom}</h2>
            <div className="rubrique-source">
                <span>Mise à jour <AFournir /></span>
                <span>Source officielle <AFournir /></span>
                <span>Piste&nbsp;: {piste}</span>
            </div>
            {children}
            {points.length > 0 && (
                <div className="points">
                    {points.map((point) => <div key={point}><span>{point}</span><AFournir /></div>)}
                </div>
            )}
        </section>
    );
}

export default Rubrique;
