import CarteBenin from "../../Commun/CarteBenin";
import type { SejourDetaille } from "../../../data/sejours";

function Localisation({ sejour }: { sejour: SejourDetaille }) {
    const { etapes } = sejour.fiche;

    return (
        <section className="fiche-bloc">
            <h2>Où se passe le séjour</h2>
            <div className="flex flex-wrap items-center gap-x-12 gap-y-8">
                <div className="w-[220px]">
                    <CarteBenin
                        actives={sejour.regions}
                        reperes={etapes.map(({ numero }) => numero)}
                        etiquettes={false}
                    />
                </div>
                <ul className="flex flex-[1_1_240px] flex-col gap-4">
                    {etapes.map(({ numero, nom, texte }) => (
                        <li key={numero}><b className="font-semibold">{numero}. {nom}</b><br />{texte}</li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export default Localisation;
