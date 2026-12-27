import { CloudRain, Sun } from "lucide-react";
import type { Climat } from "../../data/saisons";

function IconeClimat({ climat }: { climat: Climat }) {
    return climat === "sec" ? <Sun size={20} /> : <CloudRain size={20} />;
}

export default IconeClimat;
