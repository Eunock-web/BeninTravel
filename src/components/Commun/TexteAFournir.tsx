import AFournir from "./AFournir";

/** Affiche un texte dont les passages [entre crochets] sont des informations à fournir. */
function TexteAFournir({ texte }: { texte: string }) {
    return texte.split(/\[(.+?)\]/).map((morceau, index) =>
        index % 2 === 1 ? <AFournir key={index}>{morceau}</AFournir> : morceau
    );
}

export default TexteAFournir;
