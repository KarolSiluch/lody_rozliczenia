import { useLiveQuery } from "dexie-react-hooks";
import { db } from "./db";
import type { Flavour, FlavourRecord, IceCreamType } from "../types";

export const useSearchResults = (searchQuery: string): FlavourRecord[] | undefined => {
    return useLiveQuery(async () => {
        if (!searchQuery) return await db.flavours
            .where('status')
            .equals(1)
            .toArray();

        return await db.flavours
            .where('[status+name]')
            .between([1, searchQuery], [1, searchQuery + '\uffff'], true, true)
            .toArray();
    }, [searchQuery]);
};

export const addFlavour = async (name: string, type: IceCreamType) => {
    const newItem: Flavour = {
        name,
        type,
        lastDelivery: null,
        status: 1
    };

    const id = await db.flavours.add(newItem);

    const result: FlavourRecord = {
        id: id,
        ...newItem
    }
    return result;
}

export const updateName = (id: number, name: string) => {
    return db.flavours.update(id, { name });
}

export const deleteFlavour = (id: number) => {
    return db.flavours.update(id, { status: 0 });
}

export const getFlavourByName = (name: string) => {
    return db.flavours
        .where('[status+name]')
        .equals([1, name])
        .first();
}
