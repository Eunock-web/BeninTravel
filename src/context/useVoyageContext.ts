import { createContext, useContext } from "react";
import type { VoyageWithMeta, useVoyageFilters } from "../hooks/useVoyageFilters";

export type ReservationPayload = {
    departDate: string;
    returnDate: string;
    travelers: number;
    voyage?: VoyageWithMeta | null;
};

export type CartItem = {
    id: number;
    title: string;
    unitPrice: number;
    travelers: number;
    departDate?: string;
    returnDate?: string;
    image?: string;
};

export type ReservationState = ReservationPayload & {
    confirmed: boolean;
    total: number;
    voyage: VoyageWithMeta | null;
};

type FiltersApi = ReturnType<typeof useVoyageFilters>;

export type VoyageContextType = {
    voyages: VoyageWithMeta[];
    filteredVoyages: VoyageWithMeta[];
    filters: FiltersApi["filters"];
    priceBounds: FiltersApi["priceBounds"];
    availableTypes: FiltersApi["availableTypes"];
    toggleType: FiltersApi["toggleType"];
    updateFilter: FiltersApi["updateFilter"];
    resetFilters: FiltersApi["resetFilters"];
    selectedVoyage: VoyageWithMeta | null;
    selectVoyage: (id: number) => void;
    reservation: ReservationState;
    confirmReservation: (payload: ReservationPayload) => void;
    cartItems: CartItem[];
    removeFromCart: (id: number) => void;
    isShopOpen: boolean;
    closeShop: () => void;
};

export const VoyageContext = createContext<VoyageContextType | undefined>(undefined);

export function useVoyageContext() {
    const ctx = useContext(VoyageContext);
    if (!ctx) {
        throw new Error("useVoyageContext doit être utilisé dans VoyageProvider");
    }
    return ctx;
}
