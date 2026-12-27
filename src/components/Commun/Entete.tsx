import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Menu, X } from "lucide-react";
import Logo from "./Logo";

const liens = [
    { vers: "/#destinations", texte: "Destinations", rubriques: ["/destinations"] },
    { vers: "/sejours", texte: "Séjours", rubriques: ["/sejours", "/reservation"] },
    { vers: "/preparer", texte: "Préparer son voyage", rubriques: ["/preparer"] },
    { vers: "/a-propos", texte: "À propos", rubriques: ["/a-propos"] },
];

function Entete() {
    const [menuOuvert, setMenuOuvert] = useState(false);
    const { pathname } = useLocation();
    const fermer = () => setMenuOuvert(false);

    return (
        <>
            <header className="entete" id="haut">
                <div className="conteneur">
                    <Logo vers="/" />

                    <nav className="nav-principale" aria-label="Menu principal">
                        {liens.map(({ vers, texte, rubriques }) => (
                            <Link
                                key={vers}
                                to={vers}
                                aria-current={rubriques.some((r) => pathname.startsWith(r)) ? "true" : undefined}
                            >
                                {texte}
                            </Link>
                        ))}
                    </nav>

                    <div className="entete-actions">
                        <div className="langues" role="group" aria-label="Langue">
                            <button type="button" aria-pressed="true" aria-label="Français">FR</button>
                            <button type="button" aria-pressed="false" aria-disabled="true" aria-label="English" title="Version anglaise à venir">EN</button>
                        </div>
                        <Link className="btn btn-contour" to="/sejours">Voir les séjours</Link>
                        <button
                            className="burger"
                            type="button"
                            aria-label="Menu"
                            aria-expanded={menuOuvert}
                            onClick={() => setMenuOuvert(!menuOuvert)}
                        >
                            {menuOuvert ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </header>

            {menuOuvert && (
                <nav className="menu-mobile" aria-label="Menu mobile">
                    <div className="conteneur">
                        {liens.map(({ vers, texte }) => (
                            <Link key={vers} to={vers} onClick={fermer}>
                                {texte}
                                <ChevronRight size={20} />
                            </Link>
                        ))}
                        <Link className="btn btn-plein mt-6 w-full" to="/sejours" onClick={fermer}>Voir les séjours</Link>
                    </div>
                </nav>
            )}
        </>
    );
}

export default Entete;
