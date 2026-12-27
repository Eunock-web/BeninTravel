import { Navigate } from "react-router-dom";
import type { RouteObject } from "react-router-dom";
import Accueil from "./components/pages/Accueil/Accueil";
import PageDestination from "./components/pages/Destination/PageDestination";
import PageSejours from "./components/pages/Sejours/PageSejours";
import PageFicheSejour from "./components/pages/FicheSejour/PageFicheSejour";
import PagePreparer from "./components/pages/Preparer/PagePreparer";
import PageAPropos from "./components/pages/APropos/PageAPropos";
import PageReservation from "./components/pages/Reservation/PageReservation";
import Shop from "./components/pages/Shop/Shop";
import ConfirmCommande from "./components/pages/ConfirmCommande";

const AppRoutes : RouteObject[] =[

    {
        path : '/',
        element : <Accueil />
    },

    {
        path : '/destinations/:id',
        element : <PageDestination />
    },

    {
        path : '/sejours',
        element : <PageSejours />
    },

    {
        path : '/sejours/:id',
        element : <PageFicheSejour />
    },

    {
        path : '/reservation/:id',
        element : <PageReservation />
    },

    {
        path : '/preparer',
        element : <PagePreparer />
    },

    {
        path : '/a-propos',
        element : <PageAPropos />
    },

    {
        path : '/shop',
        element : <Shop />
    },

    {
        path : "/confirm",
        element : <ConfirmCommande />
    },

    {
        path : "*",
        element : <Navigate to="/" replace />
    },

] 

export default AppRoutes
