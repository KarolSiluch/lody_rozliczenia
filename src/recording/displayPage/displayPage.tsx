import { ChevronsLeft, Sigma } from "lucide-react";
import type { DisplayQueryResult } from "../../types";
import { SumTile } from "../uiElements";
import DisplayWeights from "./DisplayWeights";
import { Block, List } from "konsta/react";

interface DisplayPageProps {
    display: DisplayQueryResult[] | undefined
    weights: Record<number, string>
    freezerSum: number
    displaySum: number
    usedSum: number
    setWeights: React.Dispatch<React.SetStateAction<Record<number, string>>>
}

export function DisplayPage({ display, weights, freezerSum, displaySum, usedSum, setWeights }: DisplayPageProps) {
    const getSumDescriptions = () => {
        return [
            { title: 'Suma w mroźni', sum: freezerSum, icon: <Sigma className="w-6 h-6" /> },
            { title: 'Suma w witrynie', sum: displaySum, icon: <Sigma className="w-6 h-6" /> },
            { title: 'Suma całkowita', sum: displaySum + freezerSum, icon: <Sigma className="w-6 h-6" /> },
            { title: 'Zużyte dzisiaj', sum: usedSum, icon: <ChevronsLeft className="w-6 h-6" /> }
        ]
    }

    return <>
        <DisplayWeights
            display={display}
            weights={weights}
            setWeights={setWeights}
        />
        <Block>
            <List strong inset className="my-2!">
                {getSumDescriptions().map((p, index) => <SumTile key={index} {...p} />)}
            </List>
        </Block>
    </>
}