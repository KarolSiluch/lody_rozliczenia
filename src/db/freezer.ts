import { useLiveQuery } from "dexie-react-hooks";
import { db } from "./db";
import { ActionType, BucketStatus, IceCreamType, type Bucket, type BucketQueryResult, type BucketRecord } from "../types";

export const mapBucketsWithFlavours = async (buckets: BucketRecord[]) => {
    const flavours = [...new Set(buckets.map(b => b.flavour_id))];

    const relatefFlavours = await db.flavours
        .where('id')
        .anyOf(flavours)
        .toArray();

    const flavourMap = new Map(relatefFlavours.map(f => [f.id, f]));
    const result: BucketQueryResult[] = buckets.map(b => ({
        id: b.id,
        weight: b.weight,
        deliveryDate: b.deliveryDate,
        flavour: flavourMap.get(b.flavour_id)!,
        status: b.status
    }));
    return result
}

export const getBuckets = async (status: BucketStatus) => {
    const buckets = await db.freezer
        .where('status')
        .equals(status)
        .toArray();
    return await mapBucketsWithFlavours(buckets)
}

export const useBucketsByStatus = (status: BucketStatus) => {
    return useLiveQuery(async () => await getBuckets(status), [status]);
}

export const changeBucketStatus = async (id: number, status: BucketStatus) => {
    return await db.freezer.update(id, { status: status })
}

export const addDelivery = async (buckets: Bucket[]) => {
    return await db.transaction('rw', [db.freezer, db.history, db.flavours], async () => {
        const newIds = await db.freezer.bulkAdd(buckets, { allKeys: true })
        await db.history.add({
            type: ActionType.Delivery,
            timestamp: new Date(),
            action: {
                items: newIds
            }
        });

        const flavourIds = [...new Set(buckets.map(b => b.flavour_id))];
        const now = new Date();

        await db.flavours
            .where('id')
            .anyOf(flavourIds)
            .modify({ lastDelivery: now })
    });
}

export const freezerTotalWeight = async () => {
    let sum = 0;

    await db.freezer
        .where('status')
        .equals(BucketStatus.Full)
        .each(b => {
            sum += b.weight
        });
    return sum;
}

export const useFreezerTotalWeight = () => {
    return useLiveQuery(freezerTotalWeight, []);
}

export const getCombinedWeight = async (ids: number[]) => {
    let sum = 0;
    (await db.freezer.bulkGet(ids))
        .forEach(b => {
            sum += b?.weight ?? 0;
        })
    return sum;
}

export const getBucketsCount = async () => {
    const buckets = await getBuckets(BucketStatus.Full);
    const count = buckets.reduce((acc, bucket) => {
        const { flavour } = bucket;
        const fId = flavour.id;
        if (!acc[fId]) {
            acc[fId] = {
                flavourName: flavour.name,
                quantity: 0,
                type: flavour.type
            };
        };
        acc[fId].quantity += 1
        return acc;
    }, {} as Record<number, { flavourName: string, quantity: number, type: IceCreamType }>);
    return Object.values(count);
}
