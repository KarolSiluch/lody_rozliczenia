import { Block, List, ListItem, BlockTitle } from "konsta/react";
import type { Temperatures } from "../../types";

interface TemperaturesPageProps {
    values: Temperatures;
    setValues: React.Dispatch<React.SetStateAction<Temperatures>>;
}

export function TemperaturesPage({ values, setValues }: TemperaturesPageProps) {
    const updateValues = (key: keyof Temperatures, newValue: number) => {
        setValues(prev => ({
            ...prev,
            [key]: newValue
        }));
    };

    const isNegativeField = (key: keyof Temperatures) => {
        return ['freezer', 'display1', 'display2', 'display3'].includes(key);
    };

    const handleIntegerChange = (key: keyof Temperatures, e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.currentTarget.value.replace(/\D/g, '');

        if (value === '') {
            updateValues(key, 0);
            return;
        }

        let parsedValue = parseInt(value, 10);
        if (isNaN(parsedValue)) parsedValue = 0;

        if (isNegativeField(key) && parsedValue !== 0) {
            parsedValue = -Math.abs(parsedValue);
        }

        else if (!isNegativeField(key)) {
            parsedValue = Math.abs(parsedValue);
        }

        updateValues(key, parsedValue);
    };

    const formatDisplayValue = (val: number | undefined) => {
        if (val === undefined || val === 0) return '';
        return val.toString();
    };

    const renderInputAfter = (
        key: keyof Temperatures,
        label: string,
        placeholder: string
    ) => (
        <div className="flex flex-col items-end min-w-17.5" onClick={(e) => e.stopPropagation()}>
            <span className="text-2xs uppercase text-gray-500 font-medium mb-0.5">
                {label}
            </span>
            <input
                type="text"
                inputMode={"numeric"}
                value={formatDisplayValue(values[key])}
                onChange={e => handleIntegerChange(key, e)}
                placeholder={placeholder}
                className="w-20 text-right text-lg font-bold bg-transparent border-b-2 border-stone-300 focus:border-primary focus:outline-none text-stone-800"
            />
        </div>
    );

    return (
        <Block>
            <BlockTitle className="text-left px-0! mb-2!">Temperatura w mroźni</BlockTitle>
            <List strong inset className="my-2!">
                <ListItem
                    title={<span className="font-semibold text-base">Mroźnia</span>}
                    className="py-1"
                    after={renderInputAfter('freezer', '°C', "0")}
                />

            </List>

            <BlockTitle className="text-left px-0! mt-6! mb-2!">Temperatura w witrynie</BlockTitle>
            <List strong inset className="my-2!">
                <ListItem
                    title={<span className="font-semibold text-base">Góra</span>}
                    className="py-1"
                    after={renderInputAfter('display1', '°C', "0")}
                />
                <ListItem
                    title={<span className="font-semibold text-base">Środek</span>}
                    className="py-1"
                    after={renderInputAfter('display2', '°C', "0")}
                />
                <ListItem
                    title={<span className="font-semibold text-base">Dół</span>}
                    className="py-1"
                    after={renderInputAfter('display3', '°C', "0")}
                />
            </List>

            <BlockTitle className="text-left px-0! mb-2!">Temperatura w lodówce</BlockTitle>
            <List strong inset className="my-2!">
                <ListItem
                    title={<span className="font-semibold text-base">Lodówka</span>}
                    className="py-1"
                    after={renderInputAfter('fridge', '°C', "0")}
                />
            </List>
        </Block>
    );
}