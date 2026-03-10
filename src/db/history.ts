import { useLiveQuery } from "dexie-react-hooks";
import { db } from "./db";
import { ActionType, BucketStatus, type DeliveryAction, type DeliveryDetails, type HistoryQueryResult, type HistoryRecord, type RestockAction, type RestockDetails, type SwapAction, type SwapDetails } from "../types";
import { changeBucketStatus, getCombinedWeight, mapBucketsWithFlavours } from "./freezer";


export const getUniqueBucketsIds = (actions: HistoryRecord[]) => {
    const ids = new Set<number>();

    actions.forEach(r => {
        if (r.type === ActionType.Swap) {
            const action = r.action as SwapAction;
            if (action.oldBucketId !== null) ids.add(action.oldBucketId);
            if (action.newBucketId !== null) ids.add(action.newBucketId);

        } else if (r.type === ActionType.Delivery) {
            const action = r.action as DeliveryAction;
            action.items.forEach(i => ids.add(i));
        } else if (r.type === ActionType.Restock) {
            const action = r.action as RestockAction;
            ids.add(action.bucketId);
        }
    });
    return Array.from(ids);
}

export const mapHistoryActions = async (actions: HistoryRecord[]) => {
    const relatedBuckets = getUniqueBucketsIds(actions);
    const buckets = (await db.freezer.bulkGet(relatedBuckets)).filter(b => b !== undefined);
    const mappedBuckets = new Map((await mapBucketsWithFlavours(buckets)).map(b => [b.id, b]));

    const getMappedAction = (a: HistoryRecord): SwapDetails | DeliveryDetails | RestockDetails | undefined => {
        if (a.type === ActionType.Swap) {
            const action = a.action as SwapAction;
            const oldBucket = action.oldBucketId ? mappedBuckets.get(action.oldBucketId) ?? null : null;
            const newBucket = action.newBucketId ? mappedBuckets.get(action.newBucketId) ?? null : null;
            return {
                slotId: action.slotId,
                oldBucket,
                newBucket
            }
        } else if (a.type === ActionType.Delivery) {
            const action = a.action as DeliveryAction;
            return {
                items: action.items.map(i => mappedBuckets.get(i)!)
            }
        } else if (a.type === ActionType.Restock) {
            const action = a.action as RestockAction;
            return {
                slotId: action.slotId,
                bucket: mappedBuckets.get(action.bucketId)!
            }
        };
    };

    const result: HistoryQueryResult[] = actions.map(a => ({
        id: a.id,
        type: a.type,
        timestamp: a.timestamp,
        mappedAction: getMappedAction(a)!
    }));
    return result;
}

export const useHistoryFrom = (date: Date) => {
    return useLiveQuery(async () => {
        const actions = await db.history
            .where('timestamp')
            .aboveOrEqual(date)
            .reverse()
            .toArray();
        return await mapHistoryActions(actions);
    }, [date]);
}

export const undoDelivery = (action: HistoryQueryResult) => {
    const buckets = (action.mappedAction as DeliveryDetails).items
    return db.transaction('rw', [db.freezer, db.history], async () => {
        const toDelete = buckets.map(b => b.id);
        await db.freezer.bulkDelete(toDelete);
        await db.history.delete(action.id);
    });
}

export const undoSwap = (action: HistoryQueryResult) => {
    const swap = action.mappedAction as SwapDetails
    return db.transaction('rw', [db.display, db.freezer, db.history], async () => {
        if (swap.oldBucket) await db.freezer.update(swap.oldBucket.id, { status: BucketStatus.Shop });
        if (swap.newBucket) await db.freezer.update(swap.newBucket.id, { status: BucketStatus.Full });

        await db.display.update(swap.slotId, {
            bucketId: swap.oldBucket?.id,
            date: new Date()
        });
        await db.history.delete(action.id)
    });
}

export const undoRestock = (action: HistoryQueryResult) => {
    const restock = action.mappedAction as RestockDetails;
    const bucketId = restock.bucket.id;
    return db.transaction('rw', [db.display, db.freezer, db.history], async () => {

        await changeBucketStatus(bucketId, BucketStatus.Shop);
        await db.display.update(restock.slotId, { bucketId: bucketId });
        await db.history.delete(action.id);
    });
}

export const deliveryWeightFrom = async (day?: Date) => {
    const collection = day
        ? db.history.where('timestamp').above(day)
        : db.history.toCollection();

    const deliveries = await collection
        .filter(h => h.type === ActionType.Delivery)
        .toArray();

    const buckets: number[] = deliveries.flatMap(d => (d.action as DeliveryAction).items);
    return getCombinedWeight(buckets);
}

export const useHistoryByDate = (selectedDate: Date | string) => (
    useLiveQuery(async () => {
        const startDate = new Date(selectedDate);
        startDate.setHours(0, 0, 0, 0);

        const endDate = new Date(selectedDate);
        endDate.setDate(startDate.getDate() + 1);

        const result = await db.history
            .where('timestamp')
            .between(startDate, endDate)
            .reverse()
            .toArray();
        return await mapHistoryActions(result);
    }, [selectedDate])
)
