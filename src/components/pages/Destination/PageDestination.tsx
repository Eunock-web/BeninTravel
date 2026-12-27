import { Navigate, useParams } from "react-router-dom";
import MiseEnPage from "../../Commun/MiseEnPage";
import { destinations } from "../../../data/destinations";
import { infosDestination } from "../../../data/pages";
import Presentation from "./Presentation";
import Histoire from "./Histoire";
import LieuxAVoir from "./LieuxAVoir";
import Respect from "./Respect";
import SejoursLies from "./SejoursLies";
import DestinationsProches from "./DestinationsProches";

function PageDestination() {
    const { id } = useParams();
    const destination = destinations.find((d) => d.id === id);

    if (!destination) return <Navigate to="/#destinations" replace />;

    return (
        <MiseEnPage page={infosDestination(destination)}>
            <Presentation destination={destination} />
            <Histoire destination={destination} />
            <LieuxAVoir destination={destination} />
            <Respect destination={destination} />
            <SejoursLies destination={destination} />
            <DestinationsProches destination={destination} />
        </MiseEnPage>
    );
}

export default PageDestination;
