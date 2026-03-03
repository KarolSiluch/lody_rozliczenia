type ValueOf<T> = T[keyof T]

export const IceCreamType = {
    Milky: 0,
    Sorbet: 1
} as const;

export type IceCreamType = ValueOf<typeof IceCreamType>

export interface FlavourRecord {
    id: number,
    name: string,
    type: IceCreamType
}

export interface BucketRecord {
    id: number,
    flavour_id: FlavourRecord
    weight: number
    deliveryDate: Date
}
