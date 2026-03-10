import {
    Block,
    BlockTitle,
    Button,
    List,
    ListItem,
    Sheet,
    Toolbar,
} from "konsta/react";
import { type BucketQueryResult, type DisplayQueryResult } from "../types";
import { useDisplayData } from "../db/display";
import { getTypeIcon } from "../support";


interface BucketSwapperProps {
    opened: boolean
    close: () => void
    onClick: (slot: DisplayQueryResult) => void
}


export default function BucketSwapper({ opened, close, onClick }: BucketSwapperProps) {
    const display = useDisplayData();

    const getTitle = (bucket: BucketQueryResult | undefined) => {
        return !bucket ? 'Puste miejsce' : bucket.flavour.name;
    };

    return (
        <Sheet
            className="bg-stone-100 h-full flex flex-col"
            opened={opened}
            onBackdropClick={close}
        >
            <Toolbar top className="mt-2 shrink-0">
                <div className="title font-bold text-lg w-full text-center">Wybierz smak</div>
            </Toolbar>

            <BlockTitle className="mt-2 mb-1 shrink-0">Smaki w witrynie do wymienienia</BlockTitle>

            <div className="flex-1 overflow-y-auto touch-pan-y border-t border-b border-black/5">
                <Block className="m-0 py-4">
                    <List
                        strong
                        inset
                        className="m-0!"
                    >
                        {display?.map(d => (
                            <ListItem
                                key={d.id}
                                title={getTitle(d.bucket)}
                                media={getTypeIcon(d.bucket?.flavour.type)}
                                onClick={() => onClick(d)}
                                className="active:bg-black/5 cursor-pointer"
                            />
                        ))}
                    </List>
                </Block>
            </div>

            <div className="p-4 shrink-0 mb-4">
                <Button
                    large
                    raised
                    onClick={close}
                    className='rounded-xl shadow-sm'
                >
                    Zamknij
                </Button>
            </div>
        </Sheet>
    );
}