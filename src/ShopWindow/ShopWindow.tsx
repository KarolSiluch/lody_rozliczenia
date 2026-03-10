import React, { useState } from "react";
import {
    Block,
    BlockTitle,
    List,
    ListItem,
    Sheet,
    Toolbar,
    Button,
} from "konsta/react";
import { Trash2 } from "lucide-react";
import { moveBucket, moveToFreezer, useDisplayData } from "../db/display";
import { getTypeIcon, getTypeName } from "../support";
import type { DisplayQueryResult } from "../types";
import { ShiftEndNottification } from "../uiElements";

interface ShopWindowProps {
    done: boolean
    showMessage: (message: string) => void
}

export default function ShopWindow({ done, showMessage }: ShopWindowProps) {
    const display = useDisplayData();

    const [sheetOpened, setSheetOpened] = useState(false);
    const [selectedItem, setSelectedItem] = useState<DisplayQueryResult | null>(null);
    const [weight, setWeight] = useState("");

    const amountOfStartedDays = (start: Date, end: Date) => {
        const utcStart = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
        const utcEnd = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());

        const dayMS = 1000 * 60 * 60 * 24;
        return Math.floor((utcEnd - utcStart) / dayMS);
    };

    const getDateText = (date: Date) => {
        const text = "W witrynie od ";
        const now = new Date();
        const days = amountOfStartedDays(date, now);

        if (days === 0) {
            const diffInMs = now.getTime() - date.getTime();
            const hours = Math.floor(diffInMs / (1000 * 60 * 60));
            if (hours === 0) return text + "niecałej godziny";
            if (hours === 1) return text + "godziny";
            return text + hours.toString() + " godzin";
        } else if (days === 1) {
            return text + "1 dnia";
        } else {
            return text + days.toString() + " dni";
        }
    };

    const handleItemClick = (item: DisplayQueryResult) => {
        if (!item.bucket) return;
        if (done) return;
        setSelectedItem(item);
        setWeight("");
        setSheetOpened(true);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = e.currentTarget.value.replace(/\D/g, '');

        if (value.length > 3) {
            value = value.slice(0, 3);
        }

        let formattedValue = value;
        if (value.length > 1) {
            formattedValue = value.charAt(0) + ',' + value.slice(1);
        }

        setWeight(formattedValue);
    };

    const handleMoveToFreezer = () => {
        const numericWeight = parseFloat(weight);
        if (isNaN(numericWeight) || numericWeight <= 0) return;

        moveToFreezer(selectedItem!, numericWeight)
            .then(() => showMessage("Przeniesiono do mroźni!"))
            .catch(() => showMessage("Wystąpił nieoczekiwany błąd!"));
        setSheetOpened(false);
    };

    const handleDelete = () => {
        moveBucket(selectedItem!, null)
            .then(() => showMessage("Usunięto z witryny!"))
            .catch(() => showMessage("Wystąpił nieoczekiwany błąd!"));
        setSheetOpened(false);
    }

    return <>
        {done && <ShiftEndNottification />}
        <BlockTitle>Smaki w witrynie</BlockTitle>
        <Block className="pb-8">
            <List strong inset className="my-2!">
                {display?.map(s => (
                    <ListItem
                        key={s.id}
                        onClick={() => handleItemClick(s)}
                        title={
                            <span className={s.bucket ? "font-semibold" : "text-gray-400"}>
                                {s.bucket?.flavour.name || "Puste miejsce"}
                            </span>
                        }
                        header={getTypeName(s.bucket?.flavour.type)}
                        media={getTypeIcon(s.bucket?.flavour.type)}
                        footer={getDateText(s.date)}
                        className="py-1"
                    />
                ))}
            </List>
        </Block>

        <Sheet
            className="bg-stone-50"
            opened={sheetOpened}
            onBackdropClick={() => setSheetOpened(false)}
        >
            <Toolbar top className="shrink-0 mt-2 bg-transparent">
                <span className="font-bold text-xl text-stone-900">Zarządzaj smakiem</span>
            </Toolbar>

            <div className="pb-10 overflow-y-auto max-h-[85vh] safe-areas">
                <BlockTitle className="mb-2">Aktualizacja stanu</BlockTitle>
                <div>
                    <List strong inset className="mt-0">
                        <ListItem
                            title={<span className="font-bold text-stone-800">{selectedItem?.bucket?.flavour.name}</span>}
                            header="Wybrany smak"
                            media={getTypeIcon(selectedItem?.bucket?.flavour.type)}
                            after={
                                <div className="flex flex-col items-end min-w-20" onClick={(e) => e.stopPropagation()}>
                                    <span className="text-2xs uppercase text-stone-400 font-bold tracking-wider">
                                        Waga (kg)
                                    </span>
                                    <input
                                        type="text"
                                        inputMode="decimal"
                                        value={weight}
                                        onChange={handleChange}
                                        placeholder="0,00"
                                        className="w-20 text-right text-2xl font-black bg-transparent border-b-2 border-primary focus:outline-none text-primary placeholder:text-stone-300"
                                    />
                                </div>
                            }
                        />
                    </List>

                </div>

                <Block className="mb-4 flex flex-col gap-3">
                    <Button
                        large
                        raised
                        onClick={handleMoveToFreezer}
                        className='rounded-xl shadow-sm'
                        disabled={!weight || parseFloat(weight) <= 0}
                    >
                        Przenieś do mroźni
                    </Button>


                    <Button
                        large
                        outline
                        onClick={handleDelete}
                        className='rounded-xl border-red-500 text-red-500'
                    >
                        <Trash2 size={20} className="mr-2" />
                        Usuń pojemnik z witryny
                    </Button>
                </Block>
            </div>
        </Sheet>
    </>
}