import Dexie, { type EntityTable } from "dexie";
import { type AdditionRecord, type BucketRecord, type DisplaySlot, type FlavourRecord, type HistoryRecord, type SettlementRecord } from "../types";


class Database extends Dexie {
    flavours!: EntityTable<FlavourRecord, 'id'>;
    freezer!: EntityTable<BucketRecord, 'id'>;
    display!: EntityTable<DisplaySlot, 'id'>;
    history!: EntityTable<HistoryRecord, 'id'>;
    settlements!: EntityTable<SettlementRecord, 'id'>;
    additions!: EntityTable<AdditionRecord, 'id'>;

    constructor() {
        super('LodyPrawdziwe');
        this.version(1).stores({
            flavours: '++id, name, type, status, [status+name]',
            freezer: '++id, status',
            display: 'id',
            history: '++id, timestamp, type',
            settlements: '++id, date',
            additions: '++id, name, type'
        });

        this.on('populate', () => {
            this.display.bulkAdd(
                Array.from(
                    {length: 10},
                    (_, i) => ({
                        id: i + 1,
                        bucketId: null,
                        date: new Date()
                    })
                )
            )
        })
    }
}

export const db = new Database();
