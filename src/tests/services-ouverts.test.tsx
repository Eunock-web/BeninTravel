import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { afficher, simplifier } from "./afficher";

vi.mock("../data/ouverture", () => ({ RESERVATION_OUVERTE: true, CONTACT_OUVERT: true }));

it("réserve un séjour, du nom des voyageurs à la confirmation", async () => {
    const utilisateur = userEvent.setup();
    afficher("/reservation/koutammakou?voyageurs=2");

    const continuer = () => screen.getByRole("button", { name: "Continuer vers le paiement" });
    await utilisateur.click(continuer());
    expect(screen.getAllByText("Indiquez le nom complet de ce voyageur.")).toHaveLength(2);
    expect(document.activeElement).toBe(screen.getByLabelText("Voyageur 1, nom complet"));

    await utilisateur.type(screen.getByLabelText("Voyageur 1, nom complet"), "Afi Dossou");
    await utilisateur.type(screen.getByLabelText("Voyageur 2, nom complet"), "Koffi Dossou");
    await utilisateur.type(screen.getByLabelText("E-mail"), "afi@exemple.com");
    await utilisateur.type(screen.getByLabelText("Téléphone"), "+229 01 00 00 00 00");
    await utilisateur.click(continuer());
    expect(screen.getByText("Afi Dossou, Koffi Dossou")).toBeTruthy();

    const payer = screen.getByRole("button", { name: /^Payer/ });
    expect(simplifier(payer.textContent)).toBe("Payer 588 000 FCFA");
    await utilisateur.click(payer);
    expect(screen.getByText("Acceptez les conditions pour continuer.")).toBeTruthy();

    await utilisateur.click(screen.getByRole("checkbox"));
    await utilisateur.click(payer);
    expect(await screen.findByText("Votre séjour est réservé", undefined, { timeout: 3000 })).toBeTruthy();
});

it("n'envoie un message de contact que s'il est complet", async () => {
    const utilisateur = userEvent.setup();
    afficher("/a-propos");

    const envoyer = screen.getByRole("button", { name: "Envoyer le message" });
    await utilisateur.type(screen.getByLabelText("Nom complet"), "Afi Dossou");
    await utilisateur.type(screen.getByLabelText("E-mail"), "adresse-incomplete");
    await utilisateur.type(screen.getByLabelText("Message"), "Bonjour");
    await utilisateur.click(envoyer);
    expect(screen.getByText("Indiquez une adresse e-mail valide.")).toBeTruthy();

    await utilisateur.type(screen.getByLabelText("E-mail"), "@exemple.com");
    await utilisateur.click(envoyer);
    expect(screen.getByText("Message envoyé")).toBeTruthy();
});
