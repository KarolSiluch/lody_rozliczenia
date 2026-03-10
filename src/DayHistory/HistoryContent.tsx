import {
    Block,
    ListItem,
    List,
} from "konsta/react";
import type { HistoryQueryResult, RestockDetails } from "../types";
import { Clock } from "lucide-react";
import { ActionType, type DeliveryDetails, type SwapDetails } from "../types";
import { DeliveryTile, RestockTile, SwapTile } from "./uiElements";
import { getActionTypeName } from "../support";

interface HistoryContentProps {
    actions: HistoryQueryResult[] | undefined
}

export default function HistoryContent({ actions }: HistoryContentProps) {
    const getActionTile = (action: HistoryQueryResult) => {
        if (action.type === ActionType.Swap) return <SwapTile action={action.mappedAction as SwapDetails} />;
        if (action.type === ActionType.Delivery) return <DeliveryTile action={action.mappedAction as DeliveryDetails} />;
        if (action.type === ActionType.Restock) return <RestockTile action={action.mappedAction as RestockDetails}/>
    }

    return <div className="pb-16">
        {actions?.map((a) => (
            <List key={a.id} strong className="flex flex-col gap-2">
                <ListItem title={
                    <div className="flex items-center justify-center text-base font-bold text-gray-800 dark:text-gray-400 pt-2">
                        {getActionTypeName(a.type)}
                    </div>
                } />
                <Block>
                    {getActionTile(a)}
                    <div className="flex items-center text-base font-bold text-gray-800 dark:text-gray-400 pt-2">
                        <Clock size={18} className="mr-2 opacity-80" />
                        {a.timestamp.toLocaleTimeString('pl-PL', {
                            hour: '2-digit',
                            minute: '2-digit'
                        })}
                    </div>
                </Block>
            </List>
        ))}
    </div>
}