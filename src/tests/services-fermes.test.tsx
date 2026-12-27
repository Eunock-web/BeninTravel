import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { afficher } from "./afficher";

vi.mock("../data/ouverture", () => ({ RESERVATION_OUVERTE: false, CONTACT_OUVERT: false }));

it("prévient que la réservation est fermée et bloque le paiement", async () => {
    const utilisateur = userEvent.setup();
    afficher("/reservation/koutammakou?voyageurs=1");
    expect(screen.getByText("Les réservations ne sont pas encore ouvertes.")).toBeTruthy();

    await utilisateur.type(screen.getByLabelText("Voyageur 1, nom complet"), "Afi Dossou");
    await utilisateur.type(screen.getByLabelText("E-mail"), "afi@exemple.com");
    await utilisateur.type(screen.getByLabelText("Téléphone"), "+229 01 00 00 00 00");
    await utilisateur.click(screen.getByRole("button", { name: "Continuer vers le paiement" }));
    expect(screen.getByRole("button", { name: /^Payer/ })).toHaveProperty("disabled", true);
});

it("prévient que le contact est fermé et bloque l'envoi", () => {
    afficher("/a-propos");
    expect(screen.getByText("Ce formulaire n’est pas encore ouvert.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Envoyer le message" })).toHaveProperty("disabled", true);
});
