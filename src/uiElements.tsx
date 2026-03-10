import { Block } from "konsta/react";
import { CheckCircle2 } from "lucide-react";

export function ShiftEndNottification() {
    return <Block strong inset className="flex items-center gap-4 py-4 mt-8 rounded-2xl border-l-4 border-l-blue-500">
        <div className="shrink-0 w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
            <CheckCircle2 size={24} strokeWidth={2.5} />
        </div>

        <div className="flex flex-col">
            <h2 className="text-base font-bold text-gray-800 leading-tight">Zmiana zamknięta</h2>
            <p className="text-xs text-gray-500 leading-tight">
                Rozliczenie zostało już dzisiaj wykonane.
            </p>
        </div>
    </Block>
}