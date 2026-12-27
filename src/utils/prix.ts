/** Parité fixe : 1 € = 655,957 FCFA. */
const FCFA_PAR_EURO = 655.957;
const TAUX_FRAIS = 0.05;

const separerMilliers = (montant: number) =>
    String(Math.round(montant)).replace(/\B(?=(\d{3})+$)/g, "\u00a0");

export const formatFCFA = (montant: number) => `${separerMilliers(montant)}\u00a0FCFA`;

export const formatEuros = (montantFCFA: number) => `${separerMilliers(montantFCFA / FCFA_PAR_EURO)}\u00a0€`;

export const calculerMontants = (prixParPersonne: number, voyageurs: number) => {
    const sousTotal = prixParPersonne * voyageurs;
    const frais = sousTotal * TAUX_FRAIS;
    return { sousTotal, frais, total: sousTotal + frais };
};

export const texteVoyageurs = (nombre: number) => `${nombre}\u00a0${nombre > 1 ? "voyageurs" : "voyageur"}`;
