import {
    BlockTitle,
    Block,
    Button,
} from "konsta/react";
import { undoDelivery, undoRestock, undoSwap, useHistoryFrom } from "../db/history";
import { ActionType } from "../types";
import ConfirmUndo from "./ConfirmUndo";
import { useState } from "react";
import HistoryContent from "./HistoryContent";
import { CalendarX, CheckCircle2 } from "lucide-react";

interface DayHistoryProps {
    done: boolean
    today: Date
    showMessage: (message: string) => void
}

export default function DayHistory({ done, today, showMessage }: DayHistoryProps) {
    const [dialogOpened, setDialogOpened] = useState(false);

    const actions = useHistoryFrom(today);

    const onConfirm = () => {
        if (!actions) return;
        const selectedAction = actions[0];
        const getAction = () => {
            switch(selectedAction.type) {
                case ActionType.Delivery: return undoDelivery(selectedAction);
                case ActionType.Swap: return undoSwap(selectedAction);
                case ActionType.Restock: return undoRestock(selectedAction);
                default: return undefined;
            }
        };
        getAction()
            ?.then(() => showMessage("Usunięto akcję!"))
            .catch(() => showMessage("Coś poszło nie tak!"));
    }

    if (!actions || actions.length === 0) {
        return <Block strong inset className="flex flex-col items-center justify-center py-12 text-center mt-24 rounded-2xl">
            <div className="w-32 h-32 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center mb-6">
                <CalendarX size={96} strokeWidth={2.5} />
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-2">Jeszcze nic nie zrobiono!</h2>
            <p className="text-gray-500 mb-8 px-4 leading-relaxed">
                Nie wykonano dzisiaj żadnej akcji.
                Każdą czynność można cofnąć w tym panelu.
            </p>
        </Block>;
    }
    return <>
        <BlockTitle large>
            {today.toLocaleDateString('pl-PL', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            })}r
        </BlockTitle>
        {done ? <Block strong inset className="flex flex-col items-center justify-center py-12 text-center mt-16 rounded-2xl">
            <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 size={40} strokeWidth={2.5} />
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-2">Zmiana zamknięta!</h2>
            <p className="text-gray-500 mb-8 px-4 leading-relaxed">
                Dzisiejsze rozliczenie zostało już pomyślnie zapisane w bazie danych.
            </p>
        </Block>
            : actions?.length !== 0 && <Block strong className="space-y-4">
                <p>Przywróć aplikację do stanu z przed wykonaniem ostatniej czynności</p>
                <Button
                    large
                    raised onClick={() => setDialogOpened(true)}
                    className='rounded-xl'
                >
                    Cofnij ostatnią aktywność
                </Button>
            </Block>}

        <HistoryContent actions={actions} />

        <ConfirmUndo
            opened={dialogOpened}
            close={() => setDialogOpened(false)}
            onConfirm={onConfirm}
        />
    </>
}