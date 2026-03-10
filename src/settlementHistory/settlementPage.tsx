import { Block, Button, List, Segmented, SegmentedButton } from "konsta/react";
import SettlementDetailsPage from "./settlementHistory";
import { BanknoteArrowDown, CalendarDays, ChevronLeft, ChevronRight, Notebook, SaveOff } from "lucide-react";
import { useState } from "react";
import { useSettlementByDate } from "../db/recordings";
import HistoryContent from "../DayHistory/HistoryContent";
import { useHistoryByDate } from "../db/history";
import type { HistoryQueryResult } from "../types";

export default function SettlementPage() {
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [currentPage, setCurrentPage] = useState(true);
    const data = useSettlementByDate(selectedDate);
    const actions = useHistoryByDate(selectedDate);

    const shiftDate = (days: number) => {
        const current = new Date(selectedDate);
        current.setDate(current.getDate() + days);
        setSelectedDate(current.toISOString().split('T')[0]);
    };

    const displayDate = new Date(selectedDate).toLocaleDateString('pl-PL', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });

    return (<>
        <List strong inset className="mt-4">
            <Block className="flex flex-row items-center justify-between w-full">
                <Button clear rounded onClick={() => shiftDate(-1)} className="w-12 h-12">
                    <ChevronLeft className="w-6 h-6 text-blue-500" />
                </Button>
                <div className="flex flex-col items-center relative py-2">
                    <span className="text-2xs font-semibold text-gray-400 uppercase tracking-widest mb-1">
                        Data rozliczenia
                    </span>
                    <div className="flex items-center text-blue-500">
                        <CalendarDays className="w-5 h-5 mr-2" />
                        <span className="text-lg font-bold text-black dark:text-white">
                            {displayDate}
                        </span>
                    </div>
                    <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => {
                            if (e.target.value) setSelectedDate(e.target.value);
                        }}
                        className="absolute inset-0 w-full h-full opacity-0 z-10 cursor-pointer"
                    />
                </div>
                <Button clear rounded onClick={() => shiftDate(1)} className="w-12 h-12">
                    <ChevronRight className="w-6 h-6 text-blue-500" />
                </Button>
            </Block>

            <Segmented>
                <SegmentedButton
                    active={currentPage}
                    onClick={() => setCurrentPage(true)}
                    className="h-auto py-2"
                >
                    <div className="flex flex-col items-center justify-center">
                        <BanknoteArrowDown className="w-5 h-5 mb-1" />
                        <span className="text-sm font-medium">Rozliczenie</span>
                    </div>
                </SegmentedButton>
                <SegmentedButton
                    active={!currentPage}
                    onClick={() => setCurrentPage(false)}
                    className="h-auto py-2"
                >
                    <div className="flex flex-col items-center justify-center">
                        <Notebook className="w-5 h-5 mb-1" />
                        <span className="text-sm font-medium">Czynności</span>
                    </div>
                </SegmentedButton>
            </Segmented>
        </List>
        {currentPage
            ? <SettlementDetailsPage data={data} />
            : <HistoryContentPage data={actions} />
        }
    </>);
}

function HistoryContentPage({ data }: { data: HistoryQueryResult[] | undefined }) {
    if (!data || data.length === 0) return (
        <Block strong inset className="flex flex-col items-center justify-center py-12 text-center mt-12 mb-22 rounded-2xl">
            <div className="w-32 h-32 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center mb-6">
                <SaveOff size={72} strokeWidth={2.5} />
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-2">Brak historii</h2>
            <p className="text-gray-500 mb-8 px-4 leading-relaxed">
                Poszególne czynności wykonane w tym dniu są niedostępne.
            </p>
        </Block>
    );
    return <HistoryContent actions={data} />
}