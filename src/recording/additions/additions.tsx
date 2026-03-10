import { Block, List, ListItem, BlockTitle } from "konsta/react";
import { AdditionType, type AdditionRecord } from "../../types";

interface AdditionsSelectionProps {
    additions: AdditionRecord[];
    quantities: Record<number, number>;
    setQuantities: React.Dispatch<React.SetStateAction<Record<number, number>>>;
    subCup: number;
    setSumCup: (x: number) => void;
    subBowl: number;
    setSumBowl: (x: number) => void;
    extraScoops: number
}

export function AdditionsSelectionPage({
    additions, quantities, setQuantities,
    subCup, setSumCup, subBowl, setSumBowl, extraScoops
}: AdditionsSelectionProps) {

    // --- LOGIKA INPUTÓW ---
    const updateQuantity = (id: number, newValue: number) => {
        setQuantities(prev => ({
            ...prev,
            [id]: Math.max(0, newValue)
        }));
    };

    // Uniwersalna funkcja do czyszczenia wejścia (tylko cyfry)
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, setter: (val: number) => void) => {
        const value = e.currentTarget.value.replace(/\D/g, '');
        if (value === '') {
            setter(0);
            return;
        }
        setter(parseInt(value, 10));
    };

    // Ukrywanie "0" tak samo jak w temperaturach
    const formatDisplayValue = (val: number | undefined) => {
        if (val === undefined || val === 0) return '';
        return val.toString();
    };

    // Uniwersalny render dla pola input
    const renderInputAfter = (
        value: number,
        onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
        label: string = "szt."
    ) => (
        <div className="flex flex-col items-end min-w-17.5" onClick={(e) => e.stopPropagation()}>
            <span className="text-2xs uppercase text-gray-500 font-medium mb-0.5">
                {label}
            </span>
            <input
                type="text"
                inputMode="numeric"
                value={formatDisplayValue(value)}
                onChange={onChange}
                placeholder="0"
                className="w-20 text-right text-lg font-bold bg-transparent border-b-2 border-stone-300 focus:border-primary focus:outline-none text-stone-800"
            />
        </div>
    );

    // --- FILTROWANIE ---
    const coffeeAdditions = additions.filter(a => a.type === AdditionType.Coffe);
    const toppingAdditions = additions.filter(a => a.type === AdditionType.Topping);

    // --- RENDEROWANIE ELEMENTÓW ---
    const renderAdditionItem = (item: AdditionRecord) => {
        const currentQty = quantities[item.id] || 0;

        return (
            <ListItem
                key={item.id}
                title={<span className="font-semibold text-base">{item.name}</span>}
                footer={item.scoops > 0 ? `+${item.scoops} porcji za sztukę` : 'Brak dodatkowych porcji'}
                className="py-1"
                after={renderInputAfter(
                    currentQty,
                    (e) => handleInputChange(e, (val) => updateQuantity(item.id, val))
                )}
            />
        );
    };

    return (
        <Block className="px-0!">
            <Block strong className="mx-4 my-4 rounded-xl p-4">
                <div className="flex justify-between items-center">
                    <span className="text-blue-800 dark:text-blue-300 font-medium">
                        Dodatkowe porcje:
                    </span>
                    <span className="text-2xl font-black text-blue-600 dark:text-blue-400">
                        {extraScoops}
                    </span>
                </div>
            </Block>

            {coffeeAdditions.length > 0 && (
                <>
                    <BlockTitle className="text-left px-4 mb-2!">Kawy</BlockTitle>
                    <List strong inset className="my-2!">
                        {coffeeAdditions.map(renderAdditionItem)}
                    </List>
                </>
            )}

            {toppingAdditions.length > 0 && (
                <>
                    <BlockTitle className="text-left px-4 mt-6! mb-2!">Polewy i inne</BlockTitle>
                    <List strong inset className="my-2!">
                        {toppingAdditions.map(renderAdditionItem)}
                    </List>
                </>
            )}

            <BlockTitle className="text-left px-4 mt-6! mb-2!">Opakowania</BlockTitle>
            <List strong inset className="my-2!">
                <ListItem
                    title={<span className="font-semibold text-base">SUP kubek</span>}
                    className="py-1"
                    after={renderInputAfter(
                        subCup,
                        (e) => handleInputChange(e, setSumCup)
                    )}
                />
                <ListItem
                    title={<span className="font-semibold text-base">SUP miska</span>}
                    className="py-1"
                    after={renderInputAfter(
                        subBowl,
                        (e) => handleInputChange(e, setSumBowl)
                    )}
                />
            </List>
        </Block>
    );
}