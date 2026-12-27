import Rubrique from "./Rubrique";

const points = ["Repas et nuits", "Trajets courants", "Retraits et paiements", "Pourboires"];

function Budget() {
    return (
        <Rubrique id="budget" piste="BCEAO pour la monnaie" points={points}>
            <p>
                La monnaie est le franc CFA (FCFA). Sa parité avec l’euro est fixe&nbsp;: 1&nbsp;€ vaut
                655,957&nbsp;FCFA.
            </p>
        </Rubrique>
    );
}

export default Budget;
