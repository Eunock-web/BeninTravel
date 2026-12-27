function EnteteSection({ titre, chapo }: { titre: string; chapo?: string }) {
    return (
        <div className="section-entete">
            <h2>{titre}</h2>
            {chapo && <p className="chapo">{chapo}</p>}
        </div>
    );
}

export default EnteteSection;
