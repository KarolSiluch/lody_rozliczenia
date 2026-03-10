import {
    Block,
    Button,
    Sheet,
    Toolbar,
    List,
    ListItem,
    Searchbar,
    BlockTitle,
} from "konsta/react";
import { useSearchResults } from "../db/flavours";
import { motion, AnimatePresence } from 'framer-motion';
import { IceCreamType } from "../types";
import { getTypeIcon } from "../support";
import { SearchX } from "lucide-react";

interface FlavourSheetProps {
    isOpened: boolean
    searchQuery: string,
    setSearchQuery: (value: string) => void,
    close: () => void,
    handleSelect: (flavour?: string) => void
}

export default function FlavourSheet({isOpened, searchQuery, setSearchQuery, close, handleSelect}: FlavourSheetProps) {
    const searchResults = useSearchResults(searchQuery);

    return (
        <Sheet
            className="bg-stone-100 h-auto"
            opened={isOpened}
            onBackdropClick={close}
        >
            <Toolbar top className="mt-2 shrink-0">
                <div className="title font-bold text-lg w-full text-center">Wybierz smak</div>
            </Toolbar>

            <Block strong className="my-2 shrink-0">
                <Searchbar
                    placeholder="Wpisz nazwę..."
                    value={searchQuery}
                    onInput={(e) => setSearchQuery(e.currentTarget.value)}
                    onClear={() => setSearchQuery('')}
                    disableButton={false}
                />
            </Block>

            <BlockTitle className="mt-2 mb-1">Dostępne smaki ({searchResults?.length || 0})</BlockTitle>

            <div className="h-[30vh] overflow-y-auto touch-pan-y border-t border-b border-black/5">
            <Block>
                <List
                    strong
                    inset
                    className="m-0!"
                >
                    <AnimatePresence initial={false}>
                        {searchResults?.map(f => (
                            <motion.div
                                key={f.id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <ListItem
                                    title={f.name}
                                    header={f.type === IceCreamType.Milky ? 'Mleczne' : 'Sorbet'}
                                    media={getTypeIcon(f.type)}
                                    onClick={() => {
                                        setSearchQuery(f.name);
                                        handleSelect(f.name);
                                    }}
                                    className="active:bg-black/5"
                                />
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {searchQuery && searchResults?.length === 0 && (
                        <ListItem
                            title="Nic nie znaleziono"
                            media={<SearchX/>}
                        />
                    )}
                </List>
                </Block>
            </div>

            <Block strong className="space-y-4">
                <Button
                    large
                    raised
                    onClick={() => handleSelect()}
                    className='rounded-xl'
                >
                    Potwierdź
                </Button>
            </Block>
            <div className="h-6 shrink-0" />
        </Sheet>
    );
}
