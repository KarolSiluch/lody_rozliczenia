import { ClipboardX, Sigma } from "lucide-react";
import { useBucketsByStatus } from "../db/freezer";
import { getTypeIcon, getTypeName } from "../support";
import { BucketStatus, type BucketQueryResult } from "../types";
import {
    Block,
    BlockTitle,
    List,
    ListItem,
} from "konsta/react";
import { SumTile } from "../recording/uiElements";

interface FreezerContentProps {
    onClick: (bucket: BucketQueryResult) => void;
}

export default function FreezerContent({ onClick }: FreezerContentProps) {
    const freezer = useBucketsByStatus(BucketStatus.Full);

    if (freezer === undefined) return;
    if (freezer.length === 0) {
        return (
            <Block strong inset className="flex flex-col items-center justify-center py-12 text-center mt-24 rounded-2xl">
                <div className="w-32 h-32 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center mb-6">
                    <ClipboardX size={96} strokeWidth={2.5} />
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-2">Mroźnia jest pusta!</h2>
                <p className="text-gray-500 mb-8 px-4 leading-relaxed">
                    Obecnie nie masz żadnych zapasów w mroźni.
                    Poczekaj na dostawę, aby móc umieścić nowe pojemniki w witrynie.
                </p>
            </Block>
        );
    }

    const groupedFreezerMap = new Map<number, BucketQueryResult[]>();

    freezer?.forEach((bucket) => {
        const key = bucket.flavour.id;
        if (!groupedFreezerMap.has(key)) {
            groupedFreezerMap.set(key, []);
        }
        groupedFreezerMap.get(key)!.push(bucket);
    });

    return (
        <>
        <Block strong>
            <List className="my-2!">
                <SumTile title="Mroźnia suma" icon={<Sigma className="w-6 h-6" />} sum={
                    freezer.reduce((sum, d) => sum + d.weight, 0)
                } />
            </List>
        </Block>
            <BlockTitle className="mb-4">Dostępne smaki ({freezer.length})</BlockTitle>

            <div className="pb-16">
                {Array.from(groupedFreezerMap.entries()).map(([flavourId, buckets]) => {
                    const flavourName = buckets[0].flavour.name;

                    return (
                        <div key={flavourId} className="last:mb-0">
                            <Block>
                                <BlockTitle className="mt-2 mb-1 text-sm text-gray-600">
                                    {flavourName} ({buckets.length})
                                </BlockTitle>

                                <div>
                                    <List strong inset className="my-0!">
                                        {buckets.map((f) => (
                                            <ListItem
                                                key={f.id}
                                                title={<span className="font-semibold text-base">{f.flavour.name}</span>}
                                                header={getTypeName(f.flavour?.type)}
                                                media={getTypeIcon(f.flavour?.type)}
                                                className="py-1"
                                                after={
                                                    <div className="flex items-center space-x-2">
                                                        <div className="flex flex-col items-end min-w-17.5">
                                                            <span className="text-2xs uppercase text-gray-500 font-medium mb-0.5">
                                                                Waga (kg)
                                                            </span>
                                                            <h1 className="w-16 text-right text-lg font-bold text-stone-800 border-b-2 border-stone-200">
                                                                {f.weight.toFixed(2).replace('.', ',')}
                                                            </h1>
                                                        </div>
                                                    </div>
                                                }
                                                footer={
                                                    <span className="text-3xs text-gray-500 font-medium mb-0.5">
                                                        Dostarczono: {f.deliveryDate.toLocaleDateString('pl-PL')}r.
                                                    </span>
                                                }
                                                onClick={() => onClick(f)}
                                            />
                                        ))}
                                    </List>
                                </div>
                            </Block>
                        </div>
                    );
                })}
            </div>
        </>
    );
}