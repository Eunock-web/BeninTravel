import Rubrique from "./Rubrique";

const points = ["Arrivée à Cotonou", "Lignes de bus", "Taxi et zémidjan", "Location avec chauffeur"];

function Transports() {
    return (
        <Rubrique id="transports" piste="transporteurs et aéroport de Cotonou" points={points}>
            <p>
                On prend le bus entre les grandes villes, le taxi ou la moto-taxi, appelée zémidjan, pour les trajets
                courts.
            </p>
        </Rubrique>
    );
}

export default Transports;
