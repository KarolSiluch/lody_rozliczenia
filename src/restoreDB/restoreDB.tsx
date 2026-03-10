import { useRef } from "react";
import { Block, Button } from "konsta/react";
import { AlertTriangle, DatabaseBackup } from "lucide-react";
import { handleFileChange } from "../db/recordings";


interface RestoreDatabaseProps {
    showMessage: (message: string) => void
}

export function RestoreDatabase({ showMessage }: RestoreDatabaseProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);

    return (
        <Block strong inset className="flex flex-col items-center p-6 text-center mt-6 rounded-2xl">
            <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-4">
                <DatabaseBackup size={32} strokeWidth={2.5} />
            </div>

            <h2 className="text-xl font-bold text-gray-800 mb-2">Przywróć dane z pliku</h2>
            <p className="text-sm text-gray-500 mb-6 leading-relaxed px-2">
                Wybierz plik kopii zapasowej <span className="font-semibold text-gray-700">(.json)</span> z pamięci telefonu, aby odtworzyć historię rozliczeń.
            </p>

            <div className="bg-red-50 border border-red-100 rounded-xl p-3.5 mb-6 w-full max-w-xs flex items-start gap-3 text-left">
                <AlertTriangle className="text-red-500 shrink-0 mt-0.5" size={18} />
                <p className="text-xs text-red-600 font-medium leading-snug">
                    <span className="font-bold block mb-0.5">Uwaga!</span>
                    <strong>Ta akcja jest nieodwracalna.</strong> Twoje obecne dane w aplikacji zostaną całkowicie nadpisane. (Nie korzystać, jeżęli nie trzeba).
                </p>
            </div>

            <input
                type="file"
                accept=".json"
                ref={fileInputRef}
                onChange={e => handleFileChange(e)
                    .then(() => showMessage("Przywrócono stan bazy."))
                    .catch(() => showMessage("Wystąpił nieoczekiwany błąd!"))
                }
                className="hidden"
            />

            <Button
                large
                className="rounded-xl flex items-center justify-center gap-2 w-full max-w-xs shadow-sm"
                onClick={() => fileInputRef.current?.click()}
            >
                <span>Wybierz plik z urządzenia</span>
            </Button>

        </Block>
    );
}