import Rubrique from "./Rubrique";

const points = ["Vaccins demandés à l’entrée", "Paludisme", "Eau et alimentation", "Pharmacies et urgences"];

function Sante() {
    return (
        <Rubrique id="sante" piste="ministère de la Santé, OMS" points={points}>
            <p>
                Prenez rendez-vous avec un médecin ou un centre de vaccination plusieurs semaines avant le départ.
            </p>
        </Rubrique>
    );
}

export default Sante;
