import EnteteSection from "../../Commun/EnteteSection";
import Photo from "../../Commun/Photo";
import type { Destination } from "../../../data/destinations";

function LieuxAVoir({ destination }: { destination: Destination }) {
    return (
        <section className="section section-suite">
            <div className="conteneur">
                <EnteteSection titre="Lieux à voir" />
                {destination.lieux.map(({ nom, photo, paragraphes }, index) => (
                    <article key={nom} className={`duo ${index % 2 === 1 ? "duo-inverse" : ""}`}>
                        <Photo legende={photo} className="aspect-[3/2] rounded-xl" />
                        <div className="texte">
                            <h3>{nom}</h3>
                            {paragraphes.map((paragraphe) => <p key={paragraphe}>{paragraphe}</p>)}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default LieuxAVoir;
