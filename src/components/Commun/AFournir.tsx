/** Signale une information que l'équipe doit encore fournir. */
function AFournir({ children = "À fournir" }: { children?: string }) {
    return <span className="a-fournir">{children}</span>;
}

export default AFournir;
