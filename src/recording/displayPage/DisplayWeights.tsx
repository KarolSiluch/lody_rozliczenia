import { Block, List, ListItem } from "konsta/react";
import { getTypeIcon, getTypeName } from "../../support";
import type { DisplayQueryResult } from "../../types";

interface DisplayWeightsProps {
    display: DisplayQueryResult[] | undefined;
    weights: Record<number, string>;
    setWeights: React.Dispatch<React.SetStateAction<Record<number, string>>>;
}

export default function DisplayWeights({ display, weights, setWeights }: DisplayWeightsProps) {
    const updateWeight = (id: number, newValue: string) => {
        setWeights(prev => ({
            ...prev,
            [id]: newValue
        }));
    };

    const handleChange = (id: number, e: React.InputEvent<HTMLInputElement>) => {
        let value = e.currentTarget.value.replace(/\D/g, '');

        if (value.length > 3) {
            value = value.slice(0, 3);
        }

        let formattedValue = value;
        if (value.length > 1) {
            formattedValue = value.charAt(0) + ',' + value.slice(1);
        }

        updateWeight(id, formattedValue);
    };

    return (
        <Block>
            <List strong inset className="my-2!">
                {display?.map(d => (<ListItem
                    key={d.id}
                    title={<span className="font-semibold text-base">{d.bucket?.flavour.name}</span>}
                    header={getTypeName(d.bucket?.flavour.type)}
                    media={getTypeIcon(d.bucket?.flavour.type)}
                    className="py-1"
                    after={
                        <div className="flex flex-col items-end min-w-17.5" onClick={(e) => e.stopPropagation()}>
                            <span className="text-2sx uppercase text-gray-500 font-medium mb-0.5">
                                Waga (kg)
                            </span>
                            <input
                                type="text"
                                inputMode="decimal"
                                value={weights[d.id] ?? ''}
                                onInput={e => handleChange(d.id, e)}
                                placeholder="0,00"
                                className="w-16 text-right text-lg font-bold bg-transparent border-b-2 border-stone-300 focus:border-primary focus:outline-none text-stone-800"
                            />
                        </div>
                    }
                />))}
            </List>
        </Block>
    );
}
