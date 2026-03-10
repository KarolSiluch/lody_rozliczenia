import { useLiveQuery } from "dexie-react-hooks";
import { db } from "./db";
import { ActionType, BucketStatus, type DisplayQueryResult, type DisplaySlot } from "../types";
import { changeBucketStatus, mapBucketsWithFlavours } from "./freezer";

const getSlotsWithBuckets = async (displaySlots: DisplaySlot[]) => {
    const buckets = [...new Set(displaySlots.map(s => s.bucketId).filter(id => id !== null))];

    const relatedBuckets = await mapBucketsWithFlavours(await db.freezer.where('id').anyOf(buckets).toArray());
    const bucketsMap = new Map(relatedBuckets.map(b => [b.id, b]));
    const result: DisplayQueryResult[] = displaySlots.map(s => ({
        id: s.id,
        bucket: s.bucketId ? bucketsMap.get(s.bucketId) : undefined,
        date: s.date
    }));
    return result;
}

export const useDisplayData = () => {
    return useLiveQuery(async () => {
        const display = await db.display.toArray();
        return await getSlotsWithBuckets(display);
    }, [])
}

export const moveBucket = (displaySlot: DisplayQueryResult, bucketId: number | null) => {
    return db.transaction('rw', [db.display, db.freezer, db.history], async () => {
        const now = new Date();
        const oldBucketId = displaySlot.bucket?.id ?? null
        await db.display.update(displaySlot.id, {
            bucketId: bucketId,
            date: now
        });

        if (bucketId) await changeBucketStatus(bucketId, BucketStatus.Shop);
        if (oldBucketId) await changeBucketStatus(oldBucketId, BucketStatus.Empty);

        await db.history.add({
            type: ActionType.Swap,
            timestamp: now,
            action: {
                slotId: displaySlot.id,
                oldBucketId: oldBucketId,
                newBucketId: bucketId
            }
        });
    });
}

export const moveToFreezer = (displaySlot: DisplayQueryResult, newWeight: number) => {
    return db.transaction('rw', [db.display, db.freezer, db.history], async () => {
        if (!displaySlot.bucket) return;

        const now = new Date();
        const bucketId = displaySlot.bucket.id;

        await changeBucketStatus(bucketId, BucketStatus.Full);
        await db.freezer.update(bucketId, { weight: newWeight });
        await db.display.update(displaySlot.id, {
            bucketId: null,
            date: now
        });

        await db.history.add({
            type: ActionType.Restock,
            timestamp: now,
            action: {
                slotId: displaySlot.id,
                bucketId: bucketId
            }
        });
    })
}


