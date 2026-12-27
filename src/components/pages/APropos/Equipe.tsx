import AFournir from "../../Commun/AFournir";
import EnteteSection from "../../Commun/EnteteSection";
import Photo from "../../Commun/Photo";

type Membre = { photo: string; nom?: string; role?: string };

const membres: Membre[] = [
    { photo: "portrait de l’équipe, 1" },
    { photo: "portrait de l’équipe, 2" },
    { photo: "portrait de l’équipe, 3" },
];

function Equipe() {
    return (
        <section className="section">
            <div className="conteneur">
                <EnteteSection titre="L’équipe" />
                <div className="equipe">
                    {membres.map(({ photo, nom, role }) => (
                        <figure key={photo} className="flex flex-col gap-4">
                            <Photo legende={photo} className="aspect-[4/5] rounded-xl" />
                            <figcaption className="flex flex-col items-start gap-1.5">
                                <span>{nom ?? <>Nom <AFournir /></>}</span>
                                <span>{role ?? <>Rôle <AFournir /></>}</span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Equipe;
