import Rubrique from "./Rubrique";

const points = [
    "Passeport béninois ou double nationalité",
    "Pays dispensés de visa",
    "Demande en ligne",
    "Prix et délais",
];

function Visa() {
    return (
        <Rubrique id="visa" piste="plateforme eVisa du Bénin" points={points}>
            <p>Les formalités dépendent de votre passeport, de la durée et du motif du voyage.</p>
        </Rubrique>
    );
}

export default Visa;
