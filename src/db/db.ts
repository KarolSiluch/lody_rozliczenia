import Dexie, { type EntityTable } from "dexie";
import { type BucketRecord, type FlavourRecord } from "../types";


class Database extends Dexie {
    flavours!: EntityTable<FlavourRecord, 'id'>;
    freezer!: EntityTable<BucketRecord, 'id'>;

    constructor() {
        super('LodyPrawdziwe');
        this.version(1).stores({
            flavours: '++id, name, type',
            freezer: '++id'
        });
    }
}

export const db = new Database();
