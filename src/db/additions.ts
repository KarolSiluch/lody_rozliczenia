import { useLiveQuery } from "dexie-react-hooks";
import { db } from "./db";
import type { Addition } from "../types";

export const useSearchResults = (searchQuery: string) => {
    return useLiveQuery(async () => {
        if (!searchQuery) return db.additions.toArray();
        return await db.additions
            .where('name')
            .startsWithIgnoreCase(searchQuery)
            .toArray()
    }, [searchQuery])
}

export const addAddition = (addition: Addition) => {
    return db.additions.add(addition);
}

export const updateAddition = (id: number, data: Addition) => {
    return db.additions.update(id, data);
}

export const deleteAddition = (id: number) => {
    return db.additions.delete(id);
}