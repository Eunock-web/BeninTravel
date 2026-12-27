export const emailValide = (texte: string) => /^\S+@\S+\.\S+$/.test(texte.trim());

/** Au moins 8 chiffres, quels que soient les espaces et l'indicatif. */
export const telephoneValide = (texte: string) => texte.replace(/\D/g, "").length >= 8;
