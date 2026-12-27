import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "../App";

/** Ouvre le site à l'adresse demandée. */
export const afficher = (adresse: string) =>
    render(
        <MemoryRouter initialEntries={[adresse]}>
            <App />
        </MemoryRouter>,
    );

/** Remplace les espaces insécables, pour comparer des textes lisibles. */
export const simplifier = (texte: string | null) => (texte ?? "").replace(/\u00a0/g, " ");
