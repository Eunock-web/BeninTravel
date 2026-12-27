import { CircleAlert } from "lucide-react";

function MessageErreur({ id, texte }: { id: string; texte: string }) {
    return <span className="champ-erreur" id={id}><CircleAlert size={20} />{texte}</span>;
}

export default MessageErreur;
