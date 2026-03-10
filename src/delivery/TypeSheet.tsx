import {
    Block,
    Button,
    Sheet,
    Toolbar,
    List,
    ListItem,
    BlockTitle,
    Radio,
} from "konsta/react";
import { type FlavourRecord, IceCreamType } from "../types";
import { useState } from "react";
import { addFlavour } from "../db/flavours";

interface TypeSheetProps {
    isOpened: boolean,
    newFlavour: string,
    selectFlavour: (flavour: FlavourRecord) => void,
    close: () => void
}

export default function TypeSheet({ isOpened, newFlavour, selectFlavour, close }: TypeSheetProps) {
    const [type, setType] = useState<IceCreamType>(IceCreamType.Milky);

    const handleAdd = async () => {
        const result = await addFlavour(newFlavour, type);
        if (result) {
            selectFlavour(result);
            close();
        }
    }

    return (
        <Sheet
            className="bg-stone-100"
            opened={isOpened}
        >
            <Toolbar top className="shrink-0 mt-4">
                <div className="title font-bold text-lg">Nieznany smak</div>
            </Toolbar>
            <BlockTitle className="mt-2 mb-1">Jaki typ ma {newFlavour}?</BlockTitle>
            <div className='mb-20'>
                <List strong inset>
                    <ListItem
                        label
                        title="Mleczne"
                        media={
                            <Radio
                                component="div"
                                checked={type === IceCreamType.Milky}
                                onChange={() => setType(IceCreamType.Milky)}
                            />
                        }
                    />

                    <ListItem
                        label
                        title="Sorbet"
                        media={
                            <Radio
                                component="div"
                                checked={type === IceCreamType.Sorbet}
                                onChange={() => setType(IceCreamType.Sorbet)}
                            />
                        }
                    />
                </List>
                <Block>
                    <Button
                        large
                        raised
                        onClick={handleAdd}
                        className='rounded-xl'
                    >
                        Dodaj do bazy
                    </Button>
                </Block>
            </div>
        </Sheet>
    );
}