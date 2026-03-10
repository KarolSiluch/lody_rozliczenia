import {
    Dialog,
    DialogButton
} from "konsta/react";
import type { BucketQueryResult, DisplayQueryResult } from "../types";
import { Plus, X } from "lucide-react";

interface SwapConfirmPreps {
    opened: boolean
    newBucket: BucketQueryResult | undefined
    displaySlot: DisplayQueryResult | undefined
    close: () => void
    onConfirm: () => void
}


export default function SwapConfirm({ opened, newBucket, displaySlot, close, onConfirm }: SwapConfirmPreps) {
    return (<Dialog
        opened={opened}
        title="Zmiana w witrynie"
        content={
            <div className="flex flex-col space-y-4 pt-2">
                <div className="flex items-center space-x-3 bg-primary/5 p-3 rounded-xl border border-primary/10">
                    <div className="shrink-0 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center shadow-sm">
                        <span className="text-xl"><Plus strokeWidth={2.5}/></span>
                    </div>
                    <div className="flex-1">
                        <div className="text-2xs uppercase tracking-wider text-primary font-bold opacity-70">Wstawiasz</div>
                        <div className="text-base font-semibold text-slate-900">{newBucket?.flavour.name}</div>
                    </div>
                </div>

                <div className="flex items-center space-x-3 bg-gray-100 p-3 rounded-xl border border-gray-100">
                    <div className="shrink-0 w-10 h-10 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center">
                        <span className="text-xl"><X strokeWidth={2.5}/></span>
                    </div>
                    <div className="flex-1">
                        <div className="text-2xs uppercase tracking-wider text-gray-400 font-bold">Zastępujesz</div>
                        <div className="text-base font-medium text-gray-600">
                            {displaySlot?.bucket ? displaySlot.bucket.flavour.name : <span className="italic opacity-60">Puste miejsce</span>}
                        </div>
                    </div>
                </div>
            </div>
        }
        buttons={
            <>
                <DialogButton onClick={close}>Anuluj</DialogButton>
                <DialogButton
                    strong
                    onClick={() => {
                        onConfirm();
                        close();
                    }}
                >Potwierdź</DialogButton>
            </>
        }
    />);
}