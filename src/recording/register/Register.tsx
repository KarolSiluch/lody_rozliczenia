import { Block, List, ListItem, BlockTitle } from "konsta/react";
import type { RegisterValues } from "../../types";

interface RegisterPageProps {
    values: RegisterValues;
    setValues: React.Dispatch<React.SetStateAction<RegisterValues>>;
    averagePortion: number
}

export function RegisterPage({ values, setValues, averagePortion }: RegisterPageProps) {
    const updateValues = (key: keyof RegisterValues, newValue: number) => {
        setValues(prev => ({
            ...prev,
            [key]: newValue
        }));
    };

    const handleDecimalChange = (key: keyof RegisterValues, e: React.ChangeEvent<HTMLInputElement>) => {
        let value = e.currentTarget.value.replace(/\D/g, '');

        if (value.length > 7) {
            value = value.slice(0, 7);
        }

        let formattedString = value;
        if (value.length > 2) {
            formattedString = value.slice(0, -2) + ',' + value.slice(-2);
        } else if (value.length === 2) {
            formattedString = '0,' + value;
        } else if (value.length === 1) {
            formattedString = '0,0' + value;
        }

        const parsedValue = parseFloat(formattedString.replace(',', '.'));
        updateValues(key, isNaN(parsedValue) ? 0 : parsedValue);
    };

    const handleIntegerChange = (key: keyof RegisterValues, e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.currentTarget.value.replace(/\D/g, '');
        const parsedValue = parseInt(value, 10);
        updateValues(key, isNaN(parsedValue) ? 0 : parsedValue);
    };

    const formatDisplayValue = (val: number | undefined, isDecimal: boolean) => {
        if (val === undefined || val === 0) return '';
        if (isDecimal) return val.toFixed(2).replace('.', ',');
        return val.toString();
    };

    const renderInputAfter = (
        key: keyof RegisterValues,
        label: string,
        isDecimal: boolean,
        placeholder: string
    ) => (
        <div className="flex flex-col items-end min-w-17.5" onClick={(e) => e.stopPropagation()}>
            <span className="text-2xs uppercase text-gray-500 font-medium mb-0.5">
                {label}
            </span>
            <input
                type="text"
                inputMode={isDecimal ? "decimal" : "numeric"}
                value={formatDisplayValue(values[key], isDecimal)}
                onChange={e => isDecimal ? handleDecimalChange(key, e) : handleIntegerChange(key, e)}
                placeholder={placeholder}
                className="w-20 text-right text-lg font-bold bg-transparent border-b-2 border-stone-300 focus:border-primary focus:outline-none text-stone-800"
            />
        </div>
    );

    return (
        <Block>
            <BlockTitle className="text-left px-0! mb-2!">Dane z kasy fiskalnej</BlockTitle>
            <List strong inset className="my-2!">
                <ListItem
                    title={<span className="font-semibold text-base">Liczba paragonów</span>}
                    className="py-1"
                    after={renderInputAfter('receiptNum', 'Sztuki', false, "0")}
                />
                <ListItem
                    title={<span className="font-semibold text-base">Utarg całkowity</span>}
                    className="py-1"
                    after={renderInputAfter('total', 'PLN', true, "0,00")}
                />
                <ListItem
                    title={<span className="font-semibold text-base">Płatność kartą</span>}
                    className="py-1"
                    after={renderInputAfter('card', 'PLN', true, "0,00")}
                />
                <ListItem
                    title={<span className="font-semibold text-base text-gray-600">Płatność gotówką</span>}
                    className="py-1 bg-stone-50 dark:bg-stone-900/30"
                    after={
                        <div className="flex flex-col items-end min-w-17.5">
                            <span className="text-2xs uppercase text-gray-400 font-medium mb-0.5">PLN</span>
                            <span className="w-20 text-right text-lg font-bold text-gray-600 px-1 border-b-2 border-transparent">
                                {(values.total - values.card).toFixed(2).replace('.', ',')}
                            </span>
                        </div>
                    }
                />
            </List>

            <BlockTitle className="text-left px-0! mt-6! mb-2!">Statystyki sprzedaży</BlockTitle>
            <List strong inset className="my-2!">
                <ListItem
                    title={<span className="font-semibold text-base">Sprzedane lody</span>}
                    className="py-1"
                    after={renderInputAfter('iceCreamNum', 'Sztuki', false, "0")}
                />
                <ListItem
                    title={<span className="font-semibold text-base">Porcje dziecięce</span>}
                    className="py-1"
                    after={renderInputAfter('kids', 'Sztuki', false, "0")}
                />
                <ListItem
                    title={<span className="font-semibold text-base">Porcje Pracownicze</span>}
                    className="py-1"
                    after={renderInputAfter('lp', 'Sztuki', false, "0")}
                />
                <ListItem
                    title={<span className="font-semibold text-base text-gray-600">Średnia porcja</span>}
                    className="py-1 bg-stone-50 dark:bg-stone-900/30"
                    after={
                        <div className="flex flex-col items-end min-w-17.5">
                            <span className="w-20 text-right text-lg font-bold text-gray-600 px-1 border-b-2 border-transparent">
                                {averagePortion.toFixed(0)}g
                            </span>
                        </div>
                    }
                />
            </List>
        </Block>
    );
}