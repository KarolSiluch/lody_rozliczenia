import { useLiveQuery } from "dexie-react-hooks";
import { ActionType, type Settlement, type SwapAction } from "../types";
import { db } from "./db";
import { freezerTotalWeight } from "./freezer";
import { deliveryWeightFrom } from "./history";
import { exportDB, importInto } from "dexie-export-import";

export const settle = async (settlement: Settlement) => {
    await db.transaction('rw', [db.history, db.freezer, db.settlements], async () => {
        await db.settlements.add(settlement);
        await dbCleanup();
    });
    downloadDatabaseBackup();
}

export const lastSettlement = async () => {
    return await db.settlements.orderBy('date')
        .reverse()
        .first()
};

const settlementWeights = async () => {
    const lastSattlement = await lastSettlement();

    const lastUsed = lastSattlement?.totalWeight || 0;
    const freezerWeight = await freezerTotalWeight();
    const deliveryWeigh = await deliveryWeightFrom(lastSattlement?.date);

    return { lastUsed, freezerWeight, deliveryWeigh };
}

export const useSettlementWeights = () => {
    return useLiveQuery(async () => {
        return await db.transaction('r', [db.settlements, db.freezer, db.history], settlementWeights);
    }, []);
}

export const useIsSettlementToday = (today: Date): boolean => {
    const isSettled = useLiveQuery<boolean>(async () => {
        const lastSettlementData = await lastSettlement();

        if (!lastSettlementData) return false;
        return lastSettlementData.date >= today;
    }, [today]);

    return isSettled ?? false;
}

export const downloadDatabaseBackup = async () => {
    const rawBlob = await exportDB(db);

    const blob = new Blob([rawBlob], { type: 'application/json;charset=utf-8' });

    const dateStr = new Date().toISOString().split('T')[0];
    const fileName = `rozliczenie_${dateStr}.json`;

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();

    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};

export const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    await importInto(db, file, { clearTablesBeforeImport: true });
    window.location.reload();
};

export const useSettlementByDate = (selectedDate: Date | string) => (
    useLiveQuery(async () => {
        const startDate = new Date(selectedDate);
        startDate.setHours(0, 0, 0, 0);

        const endDate = new Date(selectedDate);
        endDate.setDate(startDate.getDate() + 1);

        return await db.settlements
            .where('date')
            .between(startDate, endDate)
            .first();
    }, [selectedDate])
)

export const dbCleanup = async () => {
    const threshold = new Date();
    threshold.setDate(threshold.getDate() - 100);
    threshold.setHours(0, 0, 0, 0);

    const history = db.history
        .where('timestamp')
        .below(threshold)

    const buckets = (await history.toArray())
        .filter(h => h.type === ActionType.Swap)
        .map(h => (h.action as SwapAction).oldBucketId)
        .filter(i => i !== null);

    await db.freezer.bulkDelete(buckets);
    await history.delete();
}
