import { regions } from "../../data/regions";
import type { RegionId } from "../../data/regions";

type CarteBeninProps = {
    /** Régions en couleur, les autres restent grises. */
    actives: RegionId[];
    /** Numéros des lieux à afficher, tous par défaut. */
    reperes?: number[];
    etiquettes?: boolean;
};

function CarteBenin({ actives, reperes, etiquettes = true }: CarteBeninProps) {
    const lieux = regions.flatMap((region) => region.lieux).filter(({ numero }) => !reperes || reperes.includes(numero));

    return (
        <svg
            role="img"
            aria-label="Carte simplifiée du Bénin : sud, centre et nord"
            viewBox="0 0 323 645"
            className="block h-auto w-full"
        >
            {regions.map(({ id, contour, couleur }) => (
                <path
                    key={id}
                    d={contour}
                    fill={actives.includes(id) ? couleur : "var(--color-bordure)"}
                    className="transition-[fill] duration-200"
                />
            ))}
            {lieux.map(({ numero, x, y }) => (
                <g key={numero}>
                    <circle cx={x} cy={y} r="12.5" fill="#fff" stroke="var(--color-encre)" strokeWidth="1.5" />
                    <text x={x} y={y + 4.8} textAnchor="middle" fontSize="14" fontWeight="600" fill="var(--color-encre)">
                        {numero}
                    </text>
                </g>
            ))}
            {etiquettes &&
                regions.map(({ id, nom, etiquette }) => (
                    <text
                        key={id}
                        x={etiquette.x}
                        y={etiquette.y}
                        textAnchor={etiquette.ancrage}
                        className="font-titre"
                        fontSize="22"
                        fontWeight="600"
                        fill={id === "nord" && actives.includes(id) ? "#fff" : "var(--color-encre)"}
                    >
                        {nom}
                    </text>
                ))}
        </svg>
    );
}

export default CarteBenin;
