import { useLiveQuery } from "dexie-react-hooks";
import { db } from "./db";
import type { IceCreamType } from "../types";

export const useSearchResults = (searchQuery: string) => {
    return useLiveQuery(async () => {
        if (!searchQuery) return db.flavours.toArray();
        return await db.flavours
            .where('name')
            .startsWithAnyOfIgnoreCase(searchQuery)
            .toArray()
    }, [searchQuery])
}

export const addFlavour = async (name: string, type: IceCreamType) => {
    if (!name.trim()) {
        return { success: false, message: "Nazwa nie może być pusta." };
    }

    try {
        const id = await db.flavours.add({
            name,
            type,
        });
        return { success: true, id: id };

    } catch {
        return { success: true, message: "Wystąpił błąd." };
    }
}

export const getFlavourById = async (id: number) => {
    try {
        const element = await db.flavours.get(id);
        if (element) {
            return { success: true, element: element };
        } else {
            return { success: true, element: null };
        }
    } catch {
        return { success: false, element: null };
    }
}