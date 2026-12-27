import { Navigate } from "react-router-dom";
import type { RouteObject } from "react-router-dom";
import Accueil from "./components/pages/Accueil/Accueil";
import PageDestination from "./components/pages/Destination/PageDestination";
import PageSejours from "./components/pages/Sejours/PageSejours";
import PageFicheSejour from "./components/pages/FicheSejour/PageFicheSejour";
import PagePreparer from "./components/pages/Preparer/PagePreparer";
import Shop from "./components/pages/Shop/Shop";
import ConfirmCommande from "./components/pages/ConfirmCommande";
import About from "./components/pages/About/About";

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
        path : '/preparer',
        element : <PagePreparer />
    },

    {
        path : '/about',
        element : <About />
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
