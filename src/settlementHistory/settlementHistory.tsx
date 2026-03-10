import { Block, BlockTitle } from 'konsta/react';
import {
    Wallet, User,
    Gauge, Snowflake, Sigma,
    Thermometer,
    Store,
    CalendarX
} from 'lucide-react';
import { getTypeIcon } from '../support';
import type { SettlementRecord } from '../types';

export default function SettlementDetailsPage({ data }: { data: SettlementRecord | undefined }) {
    if (!data) return (
        <Block strong inset className="flex flex-col items-center justify-center py-12 text-center mt-12 mb-22 rounded-2xl">
            <div className="w-32 h-32 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center mb-6">
                <CalendarX size={96} strokeWidth={2.5} />
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-2">Brak rozliczenia</h2>
            <p className="text-gray-500 mb-8 px-4 leading-relaxed">
                W tym dniu nie wykonano rozliczenia.
            </p>
        </Block>
    );

    return <div className="pb-12">
        <BlockTitle>Podsumowanie dnia</BlockTitle >
        <Block strong inset className="grid grid-cols-[40px_1fr] gap-x-4">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white shrink-0 shadow-sm">
                <User size={20} />
            </div>
            <div className="pt-1">
                <p className="text-2xs uppercase font-bold text-blue-600 leading-none mb-1">Osoba rozliczająca:</p>
                <div className="flex justify-between items-center">
                    <p className="text-lg font-bold dark:text-white leading-tight">{data.settler}</p>
                </div>
            </div>
        </Block>


        <BlockTitle>Sprzedaż i finanse</BlockTitle>
        <Block strong inset className="grid grid-cols-[40px_1fr] gap-x-4">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white shrink-0">
                <Wallet size={20} />
            </div>
            <div>
                <p className="text-2xs uppercase font-bold text-blue-600 leading-none mb-2">Utarg całkowity</p>
                <div className="text-3xl font-black text-slate-900 dark:text-white leading-none">
                    {data.register.total.toFixed(0)} <span className="text-base font-semibold text-gray-400">zł</span>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4 py-2 border-t border-gray-100 dark:border-gray-800">
                    <div className="text-center">
                        <p className="text-[16px] font-black text-gray-800 dark:text-white leading-none">
                            {data.register.card.toFixed(0)} zł
                        </p>
                        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter">Karta</p>
                    </div>
                    <div className="text-center border-x border-gray-100 dark:border-gray-800">
                        <p className="text-[16px] font-black text-gray-800 dark:text-white leading-none">
                            {(data.register.total - data.register.card).toFixed(0)} zł
                        </p>
                        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter">Gotówka</p>
                    </div>
                </div>
            </div>
        </Block>

        <BlockTitle>Wydajność lodów</BlockTitle>
        <Block strong inset className="grid grid-cols-[40px_1fr] gap-x-4">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white shrink-0">
                <Gauge size={20} />
            </div>
            <div>
                <p className="text-2xs uppercase font-bold text-blue-600 leading-none mb-2">Średnia porcja</p>
                <div className="text-3xl font-black text-slate-900 dark:text-white leading-none">
                    {data.register.averagePortion.toFixed(1).replace('.', ',')} <span className="text-base font-semibold text-gray-400">g</span>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-4 py-2 border-t border-gray-100 dark:border-gray-800">
                    <div className="text-center">
                        <p className="text-[16px] font-black text-gray-800 dark:text-white leading-none">{data.register.iceCreamNum}</p>
                        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter">Porcje</p>
                    </div>
                    <div className="text-center border-x border-gray-100 dark:border-gray-800">
                        <p className="text-[16px] font-black text-gray-800 dark:text-white leading-none">{data.register.kids}</p>
                        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter">Dziecięce</p>
                    </div>
                    <div className="text-center">
                        <p className="text-[16px] font-black text-gray-800 dark:text-white leading-none">{data.register.lp}</p>
                        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-tighter">Pracownice</p>
                    </div>
                </div>
            </div>
        </Block>

        <BlockTitle>Monitoring temperatur</BlockTitle>
        <Block strong inset className="grid grid-cols-[40px_1fr] gap-x-4">
            <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white shrink-0 shadow-sm z-10">
                    <Thermometer size={20} />
                </div>
                <div className="w-0.5 bg-gray-100 dark:bg-gray-700 flex-1 my-2 rounded-full"></div>
            </div>

            <div className="pt-1 pb-2">
                <p className="text-2xs uppercase font-bold text-blue-600 leading-none mb-4">
                    Pomiary temperatur
                </p>

                <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="p-3 bg-stone-50 dark:bg-gray-800/50 rounded-2xl border border-stone-100 dark:border-gray-800 text-center">
                        <p className="text-3xs uppercase font-bold text-gray-400 mb-1">Mroźnia</p>
                        <p className="text-xl font-black text-slate-900">{data.temperatures.freezer}°C</p>
                    </div>
                    <div className="p-3 bg-stone-50 dark:bg-gray-800/50 rounded-2xl border border-stone-100 dark:border-gray-800 text-center">
                        <p className="text-3xs uppercase font-bold text-gray-400 mb-1">Lodówka</p>
                        <p className="text-xl font-black text-slate-900">{data.temperatures.fridge}°C</p>
                    </div>
                </div>

                <div className="flex items-center space-x-2 mb-2">
                    <span className="text-xs uppercase font-bold text-gray-500 tracking-wider">Witryna</span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                    {[
                        { label: 'Góra', val: data.temperatures.display1 },
                        { label: 'Środek', val: data.temperatures.display2 },
                        { label: 'Dół', val: data.temperatures.display3 }
                    ].map((t, i) => (
                        <div key={i} className="p-2 bg-stone-50 dark:bg-gray-800/50 rounded-2xl border border-stone-100 dark:border-gray-800 text-center">
                            <p className="text-3xs uppercase font-bold text-gray-400 mb-1">{t.label}</p>
                            <p className="text-base font-black text-slate-900">{t.val}°C</p>
                        </div>
                    ))}
                </div>

            </div>
        </Block>

        <BlockTitle>Stan witryny</BlockTitle>
        <Block strong inset className="grid grid-cols-[40px_1fr] gap-x-4">
            <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-stone-700 flex items-center justify-center text-white shrink-0 shadow-sm z-10">
                    <Store size={20} />
                </div>
                <div className="w-0.5 bg-gray-100 dark:bg-gray-700 flex-1 my-2 rounded-full"></div>
            </div>
            <div className="pt-1">
                <p className="text-2xs uppercase font-bold text-stone-600 leading-none mb-4">Zawartość witryny</p>
                <div className="space-y-5">
                    {data.display.map((b, index) => (
                        <div key={index} className="flex items-start space-x-3"> {/* Zmiana na items-start dla lepszego wyglądu przy wielu liniach */}
                            <div className="shrink-0 flex items-center justify-center pt-0.5 [&>svg]:w-5 [&>svg]:h-5">
                                {getTypeIcon(b.type)}
                            </div>
                            {/* Usunięto truncate, dodano whitespace-normal */}
                            <p className="text-base font-semibold dark:text-white flex-1 whitespace-normal wrap-break-word">
                                {b.flavourName}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </Block>

        <BlockTitle>Stan mroźni</BlockTitle>
        <Block strong inset className="grid grid-cols-[40px_1fr] gap-x-4">
            <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-stone-700 flex items-center justify-center text-white shrink-0 shadow-sm z-10">
                    <Snowflake size={20} />
                </div>
                <div className="w-0.5 bg-gray-100 dark:bg-gray-700 flex-1 my-2 rounded-full"></div>
            </div>
            <div className="pt-1">
                <p className="text-2xs uppercase font-bold text-stone-600 leading-none mb-4">Zawartość mroźni</p>
                <div className="space-y-5">
                    {data.freezer.buckets.map((b, index) => (
                        <div key={index} className="flex items-start space-x-3"> {/* items-start wyrównuje ikonę do pierwszej linii tekstu */}
                            <div className="shrink-0 flex items-center justify-center pt-0.5 [&>svg]:w-5 [&>svg]:h-5">
                                {getTypeIcon(b.type)}
                            </div>

                            {/* Główny kontener tekstu z zawijaniem */}
                            <p className="text-base font-semibold dark:text-white flex-1 whitespace-normal wrap-break-word">
                                {b.flavourName}
                            </p>

                            <div className="text-right min-w-12 shrink-0 pt-0.5">
                                <span className="text-base font-bold text-stone-800 dark:text-gray-200">{b.quantity}</span>
                                <span className="text-2xs font-bold text-gray-400 ml-1">szt.</span>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800 flex justify-between items-center">
                    <div className="flex items-center space-x-2 text-stone-500">
                        <Sigma size={18} className="text-stone-700" />
                        <span className="text-xs uppercase font-bold tracking-wider">Waga Razem</span>
                    </div>
                    <div className="text-right text-xl font-black text-stone-900 dark:text-white">
                        {data.freezer.totalWeight.toFixed(2).replace('.', ',')} <span className="text-xs font-bold text-stone-400">kg</span>
                    </div>
                </div>
            </div>
        </Block>
    </div >
}
