import type { Fiche } from "../../../data/fiches";

function Resume({ fiche }: { fiche: Fiche }) {
    return (
        <section className="fiche-bloc">
            <h2>En résumé</h2>
            {fiche.resume.map((paragraphe) => <p key={paragraphe}>{paragraphe}</p>)}
        </section>
    );
}

export default Resume;
