import Photo from "../../Commun/Photo";

function Intro() {
    return (
        <section className="section">
            <div className="conteneur duo">
                <div className="texte">
                    <h1>Un guide avant tout</h1>
                    <p>
                        BeninTravel aide la diaspora béninoise à renouer avec le pays, et les voyageurs étrangers à le
                        découvrir.
                    </p>
                    <p>
                        Nous donnons d’abord des repères&nbsp;: les lieux, les saisons, les démarches. Ceux qui le
                        souhaitent peuvent ensuite réserver un séjour organisé avec un guide local.
                    </p>
                </div>
                <Photo legende="guide et famille en visite, Abomey" className="aspect-[4/3] rounded-xl" />
            </div>
        </section>
    );
}

export default Intro;
