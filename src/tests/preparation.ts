import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// Fonctions du navigateur absentes de l'environnement de test.
window.scrollTo = vi.fn();
Element.prototype.scrollIntoView = vi.fn();
window.matchMedia = vi.fn().mockReturnValue({ matches: false });

afterEach(cleanup);
