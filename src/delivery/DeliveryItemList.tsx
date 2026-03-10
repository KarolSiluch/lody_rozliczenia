import {
    Block,
    List,
    ListItem,
    BlockTitle,
} from "konsta/react";
import { IceCreamType, type FlavourRecord } from "../types";
import { Package, X } from "lucide-react";
import { getTypeIcon } from "../support";

interface ItemListProps {
    deliveryItems: { flavour: FlavourRecord, weight: number }[];
    onDelete: (index: number) => void;
}

export default function ItemList({ deliveryItems, onDelete }: ItemListProps) {
    const groupedItemsMap = new Map<
        number,
        { originalIndex: number; item: { flavour: FlavourRecord; weight: number } }[]
    >();

    deliveryItems
        .forEach((item, index) => {
            const key = item.flavour.id;
            if (!groupedItemsMap.has(key)) {
                groupedItemsMap.set(key, []);
            }
            groupedItemsMap.get(key)!.push({ originalIndex: index, item });
        });

    if (deliveryItems.length === 0) {
        return <Block strong inset className="flex flex-col items-center justify-center py-12 text-center rounded-2xl">
            <div className="w-16 h-16 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center mb-6">
                <Package size={48} strokeWidth={2.5} />
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-2">Jeszcze nic nie dodano!</h2>
            <p className="text-gray-500 mb-8 px-4 leading-relaxed">
                Dodaj smaki do dostawy, aby móc wystawić je w witrynie.
            </p>
        </Block>;
    }

    return (
        <>
            <BlockTitle className="mt-2 mb-1">Kubełki w dostawie ({deliveryItems?.length || 0})</BlockTitle>

            <div>
                {Array.from(groupedItemsMap.entries())
                    .reverse()
                    .map(([flavourId, items]) => {
                        const flavourName = items[0].item.flavour.name;

                        return (
                            <div key={flavourId} className="mb-4 last:mb-0">
                                <BlockTitle className="mt-2 mb-1 text-sm text-gray-600">
                                    {flavourName} ({items.length})
                                </BlockTitle>

                                <Block>
                                    <List strong inset className="my-0!">
                                        {items.map(({ originalIndex, item }) => (
                                            <ListItem
                                                key={originalIndex}
                                                title={<span className="font-semibold text-base">{item.flavour.name}</span>}
                                                header={item.flavour.type === IceCreamType.Milky ? 'Mleczne' : 'Sorbet'}
                                                media={getTypeIcon(item.flavour.type)}
                                                className="py-1"
                                                after={
                                                    <div className="flex items-center space-x-2">
                                                        <div className="flex flex-col items-end min-w-17.5">
                                                            <span className="text-2xs uppercase text-gray-500 font-medium mb-0.5">
                                                                Waga (kg)
                                                            </span>
                                                            <h1 className="w-16 text-right text-lg font-bold text-stone-800 border-b-2 border-stone-200">
                                                                {item.weight.toFixed(2).replace('.', ',')}
                                                            </h1>
                                                        </div>

                                                        <button
                                                            onClick={() => onDelete(originalIndex)}
                                                            className="text-gray-500 active:opacity-50 p-1"
                                                        >
                                                            <X />
                                                        </button>
                                                    </div>
                                                }
                                            />
                                        ))
                                        }
                                    </List>
                                </Block>
                            </div>
                        );
                    })}
            </div>
        </>
    );
}