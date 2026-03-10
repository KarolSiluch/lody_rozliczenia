import {
    Dialog,
    DialogButton
} from "konsta/react";
import { ClipboardCheck } from "lucide-react";

interface ConfirmDeliveryProps {
    opened: boolean
    close: () => void
    onConfirm: () => void
}


export default function ConfirmDelivery({ opened, close, onConfirm }: ConfirmDeliveryProps) {
    return (<Dialog
        opened={opened}
        onBackdropClick={close}
        title={
            <div className="flex flex-col items-center justify-center">
                <div className="w-18 h-18 rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center mb-2">
                    <ClipboardCheck size={48} className=" text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"/>
                </div>
                Dodaj dostawę
            </div>
        }

        content={
            <div className="text-center text-sm leading-relaxed mt-1">
                Czy na pewno chcesz przejść dalej? (Dostawę można cofnąć).
            </div>
        }
        buttons={
            <>
                <DialogButton onClick={close} className="text-gray-500 dark:text-gray-400">
                    Anuluj
                </DialogButton>

                <DialogButton
                    strong
                    onClick={() => {
                        onConfirm();
                        close();
                    }}
                >
                    Dodaj
                </DialogButton>
            </>
        }
    />);
}