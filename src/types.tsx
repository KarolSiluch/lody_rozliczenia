type ValueOf<T> = T[keyof T]

export const IceCreamType = {
    Milky: 0,
    Sorbet: 1
} as const;

export type IceCreamType = ValueOf<typeof IceCreamType>

export const BucketStatus = {
    Full: 0,
    Shop: 1,
    Empty: 2

} as const;

export type BucketStatus = ValueOf<typeof BucketStatus>

export const PageType = {
    Display: 0,
    Freezer: 1,
    Recording: 2,
    Delivery: 3,
    Flavours: 4,
    Coffee: 5,
    DayHistory: 6,
    History: 7,
    Backup: 8,
} as const;

export type PageType = ValueOf<typeof PageType>

export interface Flavour {
    name: string
    type: IceCreamType
    lastDelivery: Date | null
    status: number
}

export interface FlavourRecord extends Flavour {
    id: number
}

export interface Bucket {
    flavour_id: number
    weight: number
    deliveryDate: Date
    status: BucketStatus
}

export interface BucketQueryResult extends Omit<BucketRecord, 'flavour_id'> {
    flavour: FlavourRecord;
}

export interface BucketRecord extends Bucket {
    id: number
}

export interface DisplaySlot {
    id: number
    bucketId: number | null
    date: Date
}

export interface DisplayQueryResult extends Omit<DisplaySlot, 'bucketId'> {
    bucket: BucketQueryResult | undefined
}

export const ActionType = {
    Swap: 0,
    Delivery: 1,
    Restock: 2
} as const;

export type ActionType = ValueOf<typeof ActionType>

export type SwapAction = { slotId: number; oldBucketId: number | null; newBucketId: number | null }
export type DeliveryAction = { items: number[] }
export type RestockAction = { slotId: number, bucketId: number }

export interface HistoryRecord {
    id: number
    type: ActionType
    timestamp: Date
    action: SwapAction | DeliveryAction | RestockAction
}

export interface SwapDetails {
    slotId: number
    oldBucket: BucketQueryResult | null
    newBucket: BucketQueryResult | null
}

export interface DeliveryDetails {
    items: BucketQueryResult[]
}

export interface RestockDetails {
    slotId: number
    bucket: BucketQueryResult
}


export interface HistoryQueryResult extends Omit<HistoryRecord, 'action'> {
    mappedAction: SwapDetails | DeliveryDetails | RestockDetails
}

export const RecordingPage = {
    Register: 0,
    Coffe: 1,
    Display: 2,
    Tempheretures: 3
} as const;

export type RecordingPage = ValueOf<typeof RecordingPage>

export interface Settlement {
    date: Date
    display: {flavourName: string, weight: number, type: IceCreamType}[]

    freezer: {
        buckets: {flavourName: string, quantity: number, type: IceCreamType}[]
        totalWeight: number
    }

    additions: {name: string, quantity: number, type: AdditionType}[]

    register: {
        averagePortion: number
    } & RegisterValues

    temperatures: Temperatures
    totalWeight: number
    settler: string
}

export interface SettlementRecord extends Settlement {
    id: number
}

export interface RegisterValues {
    receiptNum: number;
    total: number;
    card: number;
    iceCreamNum: number;
    kids: number;
    lp: number;
}

export interface Temperatures {
    freezer: number
    fridge: number
    display1: number
    display2: number
    display3: number
}

export const AdditionType = {
    Coffe: 0,
    Topping: 1,
    SUP: 2
} as const;

export type AdditionType = ValueOf<typeof AdditionType>

export interface Addition {
    name: string
    type: AdditionType
    scoops: number
}

export interface AdditionRecord extends Addition {
    id: number
}

