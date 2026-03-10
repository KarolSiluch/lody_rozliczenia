import { Card } from "konsta/react";
import { getTypeIcon, getTypeName } from "../support";
import { type DeliveryDetails, type SwapDetails, type RestockDetails } from "../types";
import { ArrowRightLeft, ArrowUpCircle, ClipboardCopy, MinusCircle, PlusCircle, Sigma, XCircle } from "lucide-react";

export function SwapTile({ action }: { action: SwapDetails }) {
    const isSwap = action.oldBucket && action.newBucket;
    const isAdd = !action.oldBucket && action.newBucket;
    const isRemove = action.oldBucket && !action.newBucket;

    const primaryColor = isAdd ? "bg-yellow-500" : isRemove ? "bg-red-500" : "bg-blue-500";
    const textColor = isAdd ? "text-yellow-600 dark:text-yellow-500" : isRemove ? "text-red-600 dark:text-red-500" : "text-blue-600 dark:text-blue-500";
    const titleText = isAdd ? "Dodano smak" : isRemove ? "Usunięto smak" : "Nowy smak";

    const Icon = isAdd ? PlusCircle : isRemove ? MinusCircle : ArrowRightLeft;
    const mainBucket = isRemove ? action.oldBucket : action.newBucket;

    return (
        <Card className="m-2! sm:m-0! p-5 bg-white border border-gray-300 rounded-4xl dark:bg-gray-900 dark:border-gray-800 overflow-hidden shadow-none">
            <div className="grid grid-cols-[40px_1fr] gap-x-4">
                <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full ${primaryColor} flex items-center justify-center text-white shrink-0 shadow-sm z-10`}>
                        <span className="text-xl"><Icon size={20} /></span>
                    </div>
                    {isSwap && <div className="w-0.5 bg-gray-200 dark:bg-gray-700 flex-1 my-1.5 rounded-full"></div>}
                </div>

                <div className={`pt-1 min-w-0 ${isSwap ? 'pb-6' : 'pb-1'}`}>
                    <p className={`text-2xs uppercase font-bold ${textColor} leading-none mb-1`}>
                        {titleText}
                    </p>

                    <div className="flex items-start space-x-2 mt-1">
                        <div className="shrink-0 mt-0.5 flex items-center justify-center [&>svg]:w-5 [&>svg]:h-5">
                            {getTypeIcon(mainBucket?.flavour.type)}
                        </div>

                        <div className="flex-1 min-w-0">
                            <p className="text-lg font-semibold dark:text-white leading-tight wrap-break-word">
                                {mainBucket?.flavour.name || "Puste"}
                            </p>
                        </div>

                        {mainBucket && (
                            <div className="shrink-0 flex flex-col items-end min-w-17.5 ml-auto">
                                <span className="text-2xs uppercase text-gray-500 font-medium mb-0.5">
                                    Waga (kg)
                                </span>
                                <h1 className="w-16 text-right text-lg font-bold text-stone-800 dark:text-gray-200 border-b-2 border-stone-200 dark:border-gray-700">
                                    {mainBucket.weight.toFixed(2)}
                                </h1>
                            </div>
                        )}
                    </div>
                </div>

                {isSwap && (
                    <>
                        <div className="flex flex-col items-center opacity-60">
                            <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-500 shrink-0 z-10">
                                <span className="text-lg"><XCircle size={20} /></span>
                            </div>
                        </div>

                        <div className="pt-1 opacity-60 min-w-0">
                            <p className="text-2xs uppercase font-bold text-gray-500 leading-none mb-1">Poprzedni</p>
                            <div className="flex items-start space-x-2 mt-1 grayscale opacity-80">
                                <div className="shrink-0 mt-0.5 flex items-center justify-center [&>svg]:w-4 [&>svg]:h-4">
                                    {getTypeIcon(action.oldBucket?.flavour.type)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-base font-medium dark:text-gray-400 leading-tight wrap-break-word">
                                        {action.oldBucket?.flavour.name || "Puste"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </Card>
    );
}

export function DeliveryTile({ action }: { action: DeliveryDetails }) {
    const totalWeight = action.items.reduce((sum, b) => sum + b.weight, 0);

    return (
        <Card className="m-2! sm:m-0! p-5 bg-white border border-gray-300 rounded-4xl dark:bg-gray-900 dark:border-gray-800 overflow-hidden shadow-none">
            <div className="grid grid-cols-[40px_1fr] gap-x-4">
                <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white shrink-0 shadow-sm z-10">
                        <ClipboardCopy size={20} />
                    </div>
                    <div className="w-0.5 bg-gray-100 dark:bg-gray-700 flex-1 my-2 rounded-full"></div>
                </div>

                <div className="pt-1 min-w-0">
                    <p className="text-2xs uppercase font-bold text-emerald-600 leading-none mb-4">
                        Nowa dostawa
                    </p>

                    <div className="space-y-6">
                        {action.items.map((f, index) => (
                            <div key={index} className="flex items-start space-x-3">
                                <div className="shrink-0 mt-0.5 flex items-center justify-center [&>svg]:w-5 [&>svg]:h-5">
                                    {getTypeIcon(f.flavour.type)}
                                </div>

                                <div className="flex-1 flex flex-col min-w-0">
                                    <p className="text-xs text-gray-400 font-medium leading-none mb-0.5 wrap-break-word">
                                        {getTypeName(f.flavour.type)}
                                    </p>
                                    <p className="text-base font-semibold dark:text-white leading-tight wrap-break-word">
                                        {f.flavour.name}
                                    </p>
                                </div>

                                <div className="shrink-0 flex flex-col items-end min-w-17.5 ml-auto">
                                    <span className="text-2xs uppercase text-gray-400 font-medium mb-0.5">
                                        Waga (kg)
                                    </span>
                                    <span className="text-base font-bold text-stone-700 dark:text-gray-300 border-b border-stone-100">
                                        {f.weight.toFixed(2).replace('.', ',')}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800 flex justify-between items-center">
                        <div className="flex items-center space-x-2 text-stone-500 shrink-0">
                            <Sigma size={18} className="text-emerald-600" />
                            <span className="text-xs uppercase font-bold tracking-wider">Łącznie</span>
                        </div>
                        <div className="text-right shrink-0">
                            <span className="text-xl font-black text-stone-900 dark:text-white">
                                {totalWeight.toFixed(2).replace('.', ',')}
                            </span>
                            <span className="text-xs font-bold text-stone-400 ml-1">kg</span>
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    );
}

export function RestockTile({ action }: { action: RestockDetails }) {
    return (
        <Card className="m-2! sm:m-0! p-5 bg-white border border-gray-300 rounded-4xl dark:bg-gray-900 dark:border-gray-800 overflow-hidden shadow-none">
            <div className="grid grid-cols-[40px_1fr] gap-x-4">
                <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center text-white shrink-0 shadow-sm z-10">
                        <ArrowUpCircle size={24} />
                    </div>
                    <div className="w-0.5 bg-gray-100 dark:bg-gray-700 flex-1 my-1.5 rounded-full"></div>
                </div>

                <div className="pt-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                        <div className="flex-1 min-w-0">
                            <p className="text-2xs uppercase font-bold text-purple-600 leading-none wrap-break-word">
                                Odstawienie do mroźni
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start space-x-2 mt-1">
                        <div className="shrink-0 mt-0.5 flex items-center justify-center [&>svg]:w-5 [&>svg]:h-5">
                            {getTypeIcon(action.bucket.flavour.type)}
                        </div>

                        <div className="flex-1 min-w-0">
                            <p className="text-lg font-semibold dark:text-white leading-tight wrap-break-word">
                                {action.bucket.flavour.name}
                            </p>
                        </div>

                        <div className="shrink-0 flex flex-col items-end min-w-17.5 ml-auto">
                            <span className="text-2xs uppercase text-gray-500 font-medium mb-0.5">
                                Waga (kg)
                            </span>
                            <h1 className="w-16 text-right text-lg font-bold text-stone-800 border-b-2 border-stone-200 dark:text-gray-200 dark:border-gray-700">
                                {action.bucket.weight.toFixed(2).replace('.', ',')}
                            </h1>
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    );
}