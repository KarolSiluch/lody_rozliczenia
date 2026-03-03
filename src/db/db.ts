import Dexie, { type EntityTable } from "dexie";
import { type FlavourRecord } from "../types";


class Database extends Dexie {
    flavours!: EntityTable<FlavourRecord, 'id'>;

    constructor() {
        super('LodyPrawdziwe');
        this.version(1).stores({
            flavours: '++id, name, type'
        });
    }
}

export const db = new Database();
