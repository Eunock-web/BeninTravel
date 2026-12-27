import { describe, expect, it } from "vitest";
import { trouverSejourDetaille } from "../data/sejours";
import { formatDate, formatPeriode } from "../utils/dates";
import { calculerMontants, formatEuros, formatFCFA } from "../utils/prix";
import { lienReservation, lireChoix } from "../utils/reservation";
import { emailValide, telephoneValide } from "../utils/validation";
import { simplifier } from "./afficher";

describe("prix", () => {
    it("ajoute 5 % de frais au prix de chaque voyageur", () => {
        expect(calculerMontants(280000, 2)).toEqual({ sousTotal: 560000, frais: 28000, total: 588000 });
    });

    it("affiche les montants en FCFA et en euros", () => {
        expect(simplifier(formatFCFA(1176000))).toBe("1 176 000 FCFA");
        expect(simplifier(formatEuros(280000))).toBe("427 €");
    });
});

describe("dates", () => {
    it("affiche une date et une période", () => {
        expect(simplifier(formatDate("2027-03-15"))).toBe("15 mars 2027");
        expect(simplifier(formatPeriode("2027-03-15", 3))).toBe("Du 15 au 17 mars 2027");
    });

    it("précise le mois de départ quand le séjour finit le mois suivant", () => {
        expect(simplifier(formatPeriode("2027-03-31", 3))).toBe("Du 31 mars au 2 avril 2027");
    });
});

describe("choix de réservation dans l'adresse", () => {
    const sejour = trouverSejourDetaille("koutammakou")!;
    const lire = (adresse: string) => lireChoix(new URLSearchParams(adresse), sejour);

    it("reprend une date et un nombre de voyageurs possibles", () => {
        expect(lire("depart=2027-03-15&voyageurs=4")).toEqual({ depart: "2027-03-15", voyageurs: 4 });
    });

    it.each(["", "voyageurs=0", "voyageurs=99", "voyageurs=1.5", "voyageurs=abc", "depart=2020-01-01"])(
        "écarte les valeurs impossibles : « %s »",
        (adresse) => expect(lire(adresse)).toEqual({ depart: "2027-03-15", voyageurs: 2 }),
    );

    it("garde le choix dans le lien", () => {
        expect(lienReservation("koutammakou", { depart: "2027-03-15", voyageurs: 3 })).toBe(
            "/reservation/koutammakou?depart=2027-03-15&voyageurs=3",
        );
    });
});

describe("validation", () => {
    it.each([["nom@exemple.com", true], [" nom@exemple.com ", true], ["nom@exemple", false], ["", false]])(
        "e-mail « %s » : %s",
        (texte, attendu) => expect(emailValide(texte)).toBe(attendu),
    );

    it.each([["+229 01 00 00 00 00", true], ["123", false], ["", false]])(
        "téléphone « %s » : %s",
        (texte, attendu) => expect(telephoneValide(texte)).toBe(attendu),
    );
});
