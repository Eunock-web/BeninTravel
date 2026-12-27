const UN_JOUR = 24 * 60 * 60 * 1000;

const formater = (date: Date, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("fr-FR", { ...options, timeZone: "UTC" }).format(date);

/** "2027-03-15" devient "15 mars 2027", avec une espace insécable après le jour. */
export const formatDate = (iso: string) => {
    const date = new Date(iso);
    return `${formater(date, { day: "numeric" })}\u00a0${formater(date, { month: "long", year: "numeric" })}`;
};

/** "2027-03-15" et 3 jours deviennent "Du 15 au 17 mars 2027". */
export const formatPeriode = (iso: string, jours: number) => {
    const debut = new Date(iso);
    const fin = new Date(debut.getTime() + (jours - 1) * UN_JOUR);
    const memeMois = debut.getUTCMonth() === fin.getUTCMonth();
    const texteDebut = formater(debut, memeMois ? { day: "numeric" } : { day: "numeric", month: "long" });
    return `Du ${texteDebut} au ${formatDate(fin.toISOString())}`;
};
