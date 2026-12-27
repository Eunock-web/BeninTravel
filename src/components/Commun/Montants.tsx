import { calculerMontants, formatEuros, formatFCFA } from "../../utils/prix";

type MontantsProps = {
    prix: number;
    voyageurs: number;
    className?: string;
};

function Montants({ prix, voyageurs, className = "" }: MontantsProps) {
    const { sousTotal, frais, total } = calculerMontants(prix, voyageurs);

    return (
        <dl className={`montants ${className}`}>
            <div><dt>{`${formatFCFA(prix)}\u00a0× ${voyageurs}`}</dt><dd>{formatFCFA(sousTotal)}</dd></div>
            <div><dt>Taxes et frais (5 %)</dt><dd>{formatFCFA(frais)}</dd></div>
            <div className="montants-total"><dt>Total</dt><dd>{formatFCFA(total)}</dd></div>
            <div className="legende justify-end">Environ {formatEuros(total)}, taxes et frais compris</div>
        </dl>
    );
}

export default Montants;
