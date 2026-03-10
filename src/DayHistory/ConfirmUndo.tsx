import {
    Dialog,
    DialogButton
} from "konsta/react";
import { TriangleAlert } from "lucide-react";

interface ConfirmUndoProps {
    opened: boolean
    close: () => void
    onConfirm: () => void
}


export default function ConfirmUndo({ opened, close, onConfirm }: ConfirmUndoProps) {
    return (<Dialog
        opened={opened}
        onBackdropClick={close}
        // Tytuł z ikoną ostrzegawczą ułożony na środku
        title={
            <div className="flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-red-50 dark:bg-red-500/10 flex items-center justify-center mb-2">
                    <TriangleAlert size={24} className=" text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"/>
                </div>
                Cofnij ostatnią akcję
            </div>
        }

        content={
            <div className="text-center text-sm leading-relaxed mt-1">
                Czy na pewno chcesz cofnąć akcję? Ta operacja jest <strong>nieodwracalna</strong>.
            </div>
        }
        buttons={
            <>
                <DialogButton onClick={close} className="text-gray-500 dark:text-gray-400">
                    Anuluj
                </DialogButton>

                <DialogButton
                    className="text-red-500! border-2 border-red-500 m-2 bg-transparent active:bg-red-200!"
                    onClick={() => {
                        onConfirm();
                        close();
                    }}
                >
                    Cofnij
                </DialogButton>
            </>
        }
    />);
}