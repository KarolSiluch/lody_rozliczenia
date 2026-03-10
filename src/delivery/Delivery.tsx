import { useState } from "react";
import { BucketStatus, type Bucket, type FlavourRecord } from "../types";
import {
    Block,
    Button,
    List,
} from "konsta/react";
import { getFlavourByName } from "../db/flavours";
import TypeSheet from "./TypeSheet";
import FlavourSheet from "./FlavouSheet";
import SelectedFlavourTile from "./SelectedFlavourTile";
import { addDelivery } from "../db/freezer";
import ItemList from "./DeliveryItemList";
import { SumTile } from "../recording/uiElements";
import { CheckCircle2, Sigma } from "lucide-react";
import ConfirmDelivery from "./ConfirmDelivery";

interface DeliveryProps {
    done: boolean
    showMessage: (message: string) => void
}

export default function Delivery({ done, showMessage }: DeliveryProps) {
    const [deliveryItems, setDeliveryItems] = useState<{ flavour: FlavourRecord, weight: number }[]>([]);
    const [selectedFlavour, setSelectedFlavour] = useState<FlavourRecord | null>(null);
    const [flavourSheetOpened, setflavourSheetOpened] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [typeSheetOpened, setTypeSheetOpened] = useState(false);
    const [dialogOpened, setDialogOpened] = useState(false);

    const handleDelete = (indexToDelete: number) => {
        setDeliveryItems((prev) => prev.filter((_, index) => index !== indexToDelete));
    };

    const addDeliveryItem = (weight: string) => {
        const weightNumber = parseFloat((weight || '0').replace(',', '.'))
        if (weightNumber === 0) {
            showMessage("Pojemnik musi mieć wagę!")
            return;
        }
        setDeliveryItems((prev) => [...prev, {
            weight: weightNumber,
            flavour: selectedFlavour!
        }])
    };

    const handleFlavourSelect = async (flavour?: string) => {
        const element = await getFlavourByName(flavour || searchQuery);
        setflavourSheetOpened(false);

        if (element) setSelectedFlavour(element);
        else setTypeSheetOpened(true);
    }

    const dbAdd = () => {
        const buckets: Bucket[] = deliveryItems.map(f => ({
            flavour_id: f.flavour.id,
            weight: f.weight,
            deliveryDate: new Date(),
            status: BucketStatus.Full
        }));
        return addDelivery(buckets);
    };

    const handleDBAdd = () => {
        dbAdd()
            .then(() => {
                showMessage("Poprawnie dodano dostawę!");
                setDeliveryItems([]);
                setSelectedFlavour(null);
            })
            .catch(() => showMessage("Wystąpił nieoczekiwany błąd!"));
    };

    if (done) {
        return <Block strong inset className="flex flex-col items-center justify-center py-12 text-center mt-[30%] rounded-2xl">
            <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 size={40} strokeWidth={2.5} />
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-2">Zmiana zamknięta!</h2>
            <p className="text-gray-500 mb-8 px-4 leading-relaxed">
                Dzisiejsze rozliczenie zostało już pomyślnie dodane.
            </p>
        </Block>;
    }
    return <>
        <Block strong className="space-y-4">
            <p>Przejdź dalej po wypełnieniu informacji.</p>
            <Button
                large
                raised onClick={() => setDialogOpened(true)}
                className='rounded-xl'
                disabled={deliveryItems.length === 0}
            >
                Dodaj dostawę do mroźni
            </Button>
        </Block>
        <Block strong>
            <List className="my-2!">
                <SumTile title="Dostawa suma" icon={<Sigma className="w-6 h-6" />} sum={
                    deliveryItems.reduce((sum, d) => sum + d.weight, 0)
                } />
            </List>
        </Block>
        <Block strong className="space-y-4">
            <p>Wybierz smak kubełka do dodania.</p>
            {selectedFlavour ?
                <SelectedFlavourTile
                    selectedFlavour={selectedFlavour}
                    openFlavourSheet={() => {
                        setSearchQuery('');
                        setflavourSheetOpened(true);
                    }}
                    onSelect={addDeliveryItem}
                /> : <Button
                    large
                    raised
                    onClick={() => {
                        setflavourSheetOpened(true);
                        setSearchQuery('');
                    }}
                    className='rounded-xl'
                >
                    Wybierz smak
                </Button>
            }
        </Block>
        <div className="mb-20">
            <ItemList
                deliveryItems={deliveryItems}
                onDelete={handleDelete}
            />
        </div>

        <FlavourSheet
            isOpened={flavourSheetOpened}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            close={() => setflavourSheetOpened(false)}
            handleSelect={handleFlavourSelect}
        />

        <TypeSheet
            isOpened={typeSheetOpened}
            newFlavour={searchQuery}
            selectFlavour={setSelectedFlavour}
            close={() => setTypeSheetOpened(false)}
        />
        <ConfirmDelivery
            opened={dialogOpened}
            close={() => setDialogOpened(false)}
            onConfirm={handleDBAdd}
        />
    </>
}