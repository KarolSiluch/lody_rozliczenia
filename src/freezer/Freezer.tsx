import { type BucketQueryResult, type DisplayQueryResult } from "../types";
import { useState } from "react";
import { moveBucket } from "../db/display";
import FreezerContent from "./FreezerContent";
import BucketSwapper from "./BucketSwapper";
import SwapConfirm from "./SwapConfirmDialog";
import { ShiftEndNottification } from "../uiElements";

interface FreezerProps {
    done: boolean
    showMessage: (message: string) => void
}

export default function Freezer({ done, showMessage }: FreezerProps) {
    const [sheetOpened, setSheetOpened] = useState(false);
    const [newBucket, setNewBucket] = useState<BucketQueryResult>();
    const [dialogOpened, setDialogOpened] = useState(false);
    const [selectedSlot, setSelectedSlot] = useState<DisplayQueryResult>();

    const handleSwap = () => {
        if (!newBucket) return;
        moveBucket(selectedSlot!, newBucket.id)
            .then(() => showMessage("Przeniesiono do witryny"))
            .catch(() => showMessage("Wystąpił nieoczekiwany błąd"));
    };

    return <>
        {done && <ShiftEndNottification />}
        <FreezerContent onClick={(bucket) => {
            if (done) return;
            setNewBucket(bucket);
            setSheetOpened(true);
        }} />

        <BucketSwapper
            opened={sheetOpened}
            close={() => setSheetOpened(false)}
            onClick={(slot) => {
                setSelectedSlot(slot);
                setDialogOpened(true);
            }}
        />

        <SwapConfirm
            opened={dialogOpened}
            newBucket={newBucket}
            displaySlot={selectedSlot}
            close={() => setDialogOpened(false)}
            onConfirm={() => {
                handleSwap();
                setSheetOpened(false);
            }}
        />
    </>
}