import { Fragment } from "react";
import { Link } from "react-router-dom";

type FilArianeProps = {
    parents: { texte: string; vers: string }[];
    page: string;
};

function FilAriane({ parents, page }: FilArianeProps) {
    return (
        <nav className="fil-ariane" aria-label="Fil d’Ariane">
            {parents.map(({ texte, vers }) => (
                <Fragment key={texte}>
                    <Link to={vers}>{texte}</Link>
                    <span aria-hidden="true">/</span>
                </Fragment>
            ))}
            <span aria-current="page">{page}</span>
        </nav>
    );
}

export default FilAriane;
