type PhotoProps = {
    /** Description de la photo : texte alternatif, ou contenu de l'emplacement réservé. */
    legende: string;
    src?: string;
    className?: string;
};

/** Affiche la photo, ou l'emplacement réservé de la maquette tant que `src` est absent. */
function Photo({ legende, src, className = "" }: PhotoProps) {
    if (src) return <img src={src} alt={legende} className={`photo ${className}`} />;
    return <div className={`photo ${className}`}>{`Photo\u00a0: ${legende}`}</div>;
}

export default Photo;
