import {
    List,
    ListItem,
    ListButton
} from "konsta/react";
import { useState } from "react";
import { type FlavourRecord, IceCreamType } from "../types";
import { getTypeIcon } from "../support";

interface SelectedFlavourTileProps {
    selectedFlavour: FlavourRecord,
    openFlavourSheet: () => void,
    onSelect: (weight: string) => void
}

export default function SelectedFlavourTile({selectedFlavour, openFlavourSheet, onSelect}: SelectedFlavourTileProps) {
    const [weight, setWeight] = useState('');

    const handleChange = (e: React.InputEvent<HTMLInputElement>) => {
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

    return (
        <List className="my-2!">
            <ListItem
                title={<span className="font-semibold text-base">{selectedFlavour.name}</span>}
                header={selectedFlavour?.type === IceCreamType.Milky ? 'Mleczne' : 'Sorbet'}
                media={getTypeIcon(selectedFlavour?.type)}
                className="py-1"
                onClick={openFlavourSheet}
                after={
                    <div className="flex flex-col items-end min-w-17.5" onClick={(e) => e.stopPropagation()}>
                        <span className="text-2sx uppercase text-gray-500 font-medium mb-0.5">
                            Waga (kg)
                        </span>
                        <input
                            type="text"
                            inputMode="decimal"
                            value={weight}
                            onInput={handleChange}
                            placeholder="0,00"
                            className="w-16 text-right text-lg font-bold bg-transparent border-b-2 border-stone-300 focus:border-primary focus:outline-none text-stone-800"
                        />
                    </div>
                }
            />
            <ListButton
                onClick={() => {
                    onSelect(weight);
                    setWeight('');
                }}
            >
                Dodaj
            </ListButton>
        </List>
    );
};