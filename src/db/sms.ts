import { AdditionType } from "../types";
import { lastSettlement } from "./recordings";

export const copySettlementToClipboard = async () => {
    const settlement = await lastSettlement();
    if (!settlement) return;
    const { total, receiptNum, iceCreamNum, kids, lp } = settlement.register;
    const { averagePortion } = settlement.register;
    const { totalWeight } = settlement.freezer;

    const message = `
📊 ROZLICZENIE DNIA ${settlement.date.toLocaleDateString('pl-PL')}
--------------------
💰 Utarg całkowity: ${total.toLocaleString('pl-PL', { minimumFractionDigits: 2 })} zł
--------------------
🧾 Liczba paragonów: ${receiptNum}
🍦 Sprzedane lody: ${iceCreamNum}
🪁 Porcje dziecięce: ${kids}
👷 Porcje pracownicze: ${lp}
⚖️ Średnia porcja: ${averagePortion.toFixed(2).replace('.', ',')} g
❄️ Waga w mroźni: ${totalWeight.toFixed(2).replace('.', ',')} kg
--------------------
🗿 Wypełniający: ${settlement.settler}
    `.trim();

    return await navigator.clipboard.writeText(message);
};

export const copyAdditionsToClipboard = async () => {
    const settlement = await lastSettlement();
    if (!settlement) return;
    const { additions } = settlement;

    const formatLine = (a: { name: string, quantity: number }) => `- ${a.name}: ${a.quantity}\n`;
    const coffees = additions
        .filter(a => a.type === AdditionType.Coffe)
        .map(formatLine)
        .join('');

    const toppings = additions
        .filter(a => a.type === AdditionType.Topping)
        .map(formatLine)
        .join('');

    const packages = additions
        .filter(a => a.type === AdditionType.SUP)
        .map(formatLine)
        .join('');

    const parts = [];
    if (coffees) parts.push(`☕ Kawy:\n${coffees}`);
    if (toppings) parts.push(`🍬 Dodatki:\n${toppings}`);
    if (packages) parts.push(`🫙 Opłata SUP:\n${packages}`);

    const message = parts.join('--------------------\n')
    return await navigator.clipboard.writeText(message);
};

export const copyTemperaturesToClipboard = async () => {
    const settlement = await lastSettlement();
    if (!settlement) return;
    const { freezer, fridge, display1, display2, display3 } = settlement.temperatures;

    const message = `
🥶 Temperatury:
- Mroźnia: ${freezer}°C
- Witryna: ${display1}°C ${display2}°C ${display3}°C
- Lodówka: ${fridge}°C
    `;
    return await navigator.clipboard.writeText(message);
};

export const copyFreezerToClipboard = async () => {
    const settlement = await lastSettlement();
    if (!settlement) return;
    const { buckets } = settlement.freezer;
    const { display } = settlement;

    const freezerTotalCount = buckets.reduce((sum, b) => sum + b.quantity, 0)
    const freezerDesc = buckets
        .map(b => `- ${b.flavourName}: x${b.quantity}`)
        .join('\n');

    const displayDesc = display
        .map(b => `- ${b.flavourName}: ${b.weight.toFixed(2)}kg`)
        .join('\n');

    const message = [
        `❄️ W mroźni:\n${freezerDesc}\nRazem: ${freezerTotalCount}`,
        `🪟 W witrynie:\n${displayDesc}`
    ].join('\n--------------------\n\n');
    return await navigator.clipboard.writeText(message);
};
