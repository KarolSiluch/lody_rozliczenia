import { ListItem, Segmented, SegmentedButton } from "konsta/react";
import { Coffee, Receipt, Store, ThermometerSnowflake } from "lucide-react";
import { RecordingPage } from "../types";
import type { ReactNode } from "react";

interface SumTileProps {
    title: string;
    sum: number;
    icon: ReactNode;
}

export function SumTile({ title, sum, icon }: SumTileProps) {
    return (
        <ListItem
            // Wrapper dodający zawijanie (break-words) i resetujący domyślne nowrap z KonstaUI
            header={<div className="wrap-break-word whitespace-normal leading-tight">{title}</div>}
            title={
                <div className="flex flex-col min-w-0">
                    <div className="text-2xl font-black text-slate-900 dark:text-white leading-none wrap-break-word">
                        {sum.toFixed(2)} <span className="text-base font-semibold text-gray-400 dark:text-gray-500">kg</span>
                    </div>
                </div>
            }
            media={
                <div className="shrink-0 w-12 h-12 rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-500">
                    {icon}
                </div>
            }
            className="py-1"
        />
    );
}

interface PageBarProps {
    currentPage: RecordingPage;
    setCurrentPage: (page: RecordingPage) => void;
}

export function PageBar({ currentPage, setCurrentPage }: PageBarProps) {
    return (
        <Segmented>
            <SegmentedButton
                active={currentPage === RecordingPage.Register}
                onClick={() => setCurrentPage(RecordingPage.Register)}
                className="h-auto py-2"
            >
                <div className="flex flex-col items-center justify-center w-full px-1 overflow-hidden">
                    <Receipt className="w-5 h-5 sm:w-6 sm:h-6 mb-1 shrink-0" />
                    <span className="text-2xs sm:text-xs font-medium truncate block w-full text-center">Kasa</span>
                </div>
            </SegmentedButton>

            <SegmentedButton
                active={currentPage === RecordingPage.Coffe}
                onClick={() => setCurrentPage(RecordingPage.Coffe)}
                className="h-auto py-2"
            >
                <div className="flex flex-col items-center justify-center w-full px-1 overflow-hidden">
                    <Coffee className="w-5 h-5 sm:w-6 sm:h-6 mb-1 shrink-0" />
                    <span className="text-2xs sm:text-xs font-medium truncate block w-full text-center">Dodatki</span>
                </div>
            </SegmentedButton>

            <SegmentedButton
                active={currentPage === RecordingPage.Display}
                onClick={() => setCurrentPage(RecordingPage.Display)}
                className="h-auto py-2"
            >
                {/* Wymuszenie w-full, ukrycia overflow i ścięcia tekstu na małych ekranach */}
                <div className="flex flex-col items-center justify-center w-full px-1 overflow-hidden">
                    <Store className="w-5 h-5 sm:w-6 sm:h-6 mb-1 shrink-0" />
                    <span className="text-2xs sm:text-xs font-medium truncate block w-full text-center">Witryna</span>
                </div>
            </SegmentedButton>

            <SegmentedButton
                active={currentPage === RecordingPage.Tempheretures}
                onClick={() => setCurrentPage(RecordingPage.Tempheretures)}
                className="h-auto py-2"
            >
                <div className="flex flex-col items-center justify-center w-full px-1 overflow-hidden">
                    <ThermometerSnowflake className="w-5 h-5 sm:w-6 sm:h-6 mb-1 shrink-0" />
                    <span className="text-2xs sm:text-xs font-medium truncate block w-full text-center">Temperatury</span>
                </div>
            </SegmentedButton>
        </Segmented>
    );
}