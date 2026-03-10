import { Coffee, Dessert, Milk, Settings, Sprout } from "lucide-react";
import { ActionType, AdditionType, IceCreamType } from "./types";

export const getTypeIcon = (type: IceCreamType | undefined) => {
    if (type !== undefined) {
        if (type === IceCreamType.Milky) return <Milk color="#4287f5" />;
        if (type === IceCreamType.Sorbet) return <Sprout color="#3ac27c" />;
    }
    return <Settings color="#43484f" />;
}

export const getTypeName = (type: IceCreamType | undefined) => {
    if (type !== undefined) {
        if (type === IceCreamType.Milky) return "Mleczne";
        if (type === IceCreamType.Sorbet) return "Sorbet";
    }
    return undefined;
}

export const getActionTypeName = (type: ActionType) => {
    if (type === ActionType.Swap) return "Zmiana w witrynie";
    if (type === ActionType.Delivery) return "Dostawa";
    if (type === ActionType.Restock) return "Odstawienie do mroźni"
}

export const getAdditionIcon = (type: AdditionType) => {
    switch (type) {
        case AdditionType.Coffe: return <Coffee color="#e11f22" />;
        case AdditionType.Topping: return <Dessert color="#818fef" />;
    }
}

export const getAdditionName = (type: AdditionType) => {
    switch (type) {
        case AdditionType.Coffe: return "Kawa";
        case AdditionType.Topping: return "Dodatek";
    }
}
