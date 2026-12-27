import Calendrier from "../../Commun/Calendrier";
import Rubrique from "./Rubrique";

function Saisons() {
    return (
        <Rubrique id="calendrier" piste="agence météo et calendrier officiel">
            <p>De décembre à mars, le temps est sec dans tout le pays.</p>
            <div className="max-w-[640px]">
                <Calendrier />
            </div>
        </Rubrique>
    );
}

export default Saisons;
