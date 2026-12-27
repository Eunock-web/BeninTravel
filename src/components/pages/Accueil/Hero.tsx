import { Link } from "react-router-dom";
import Photo from "../../Commun/Photo";

function Hero() {
    return (
        <section className="hero">
            <Photo legende="monts de l’Atacora depuis la route, lumière du matin" />
            <div className="hero-decoupe">
                <h1>Le Bénin, de la côte aux montagnes de l’Atacora</h1>
                <p>
                    Où aller, quand partir, à qui faire confiance&nbsp;: un guide pour revenir au pays ou le découvrir.
                </p>
                <Link className="btn btn-plein" to="#destinations">Explorer les destinations</Link>
            </div>
        </section>
    );
}

export default Hero;
