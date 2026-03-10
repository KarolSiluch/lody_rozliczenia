import { useState, type JSX } from "react";
import { useDisplayData } from "../db/display";
import {
    Block,
    Button,
    Dialog,
    DialogButton,
} from "konsta/react";
import { PageBar } from "./uiElements";
import { AdditionType, RecordingPage, type RegisterValues, type Settlement, type Temperatures } from "../types";
import { DisplayPage } from "./displayPage/displayPage";
import { RegisterPage } from "./register/Register";
import { settle, useSettlementWeights } from "../db/recordings";
import { TemperaturesPage } from "./temperatures/Temperature";
import { CheckCircle2, MessageSquare } from "lucide-react";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "../db/db";
import { AdditionsSelectionPage } from "./additions/additions";
import { copyAdditionsToClipboard, copyFreezerToClipboard, copySettlementToClipboard, copyTemperaturesToClipboard } from "../db/sms";
import { getBucketsCount } from "../db/freezer";

interface RecordingProps {
    done: boolean
    showMessage: (message: string) => void
}

export default function Recording({ done, showMessage }: RecordingProps) {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [settlerName, setSettlerName] = useState("");

    const resetApp = () => {
        setWeights(() => {
            const initialState: Record<number, string> = {};

            display?.forEach(d => {
                initialState[d.id] = '';
            });

            return initialState;
        });

        setRegisterValues({
            receiptNum: 0,
            total: 0,
            card: 0,
            iceCreamNum: 0,
            kids: 0,
            lp: 0,
        });

        setSettlerName("");
    }

    const handleSettle = () => {
        const doSettle = async () => {
            const buckets = display?.map(d => ({
                flavourName: d.bucket!.flavour.name,
                weight: parseFloat((weights[d.id] || '0').replace(',', '.')),
                type: d.bucket!.flavour.type
            })) || [];

            const activeAdditions = (allAdditions || [])
                .filter(a => additionQuantities[a.id] > 0)
                .map(a => ({
                    name: a.name,
                    quantity: additionQuantities[a.id],
                    type: a.type
                }));

            const freezer = await getBucketsCount();

            const newSettlement: Settlement = {
                date: new Date(),
                display: buckets,
                freezer: {
                    buckets: freezer,
                    totalWeight: freezerWeight
                },
                additions: [
                    ...activeAdditions,
                    { name: "SUP kubek", quantity: subCup, type: AdditionType.SUP },
                    { name: "SUP miska", quantity: subBowl, type: AdditionType.SUP }
                ],
                register: {
                    ...registerValuse,
                    averagePortion: averagePortion
                },
                temperatures: temperatures,
                totalWeight: freezerWeight + displayWeight,
                settler: settlerName.trim()
            };

            await settle(newSettlement);
        }
        doSettle()
            .then(() => {
                setIsDialogOpen(false);
                resetApp();
                showMessage("Zakończono zmianę!")
            })
            .catch(() => showMessage("Wystąpił błąd!"));
    };

    const [currentPage, setCurrentPage] = useState<RecordingPage>(RecordingPage.Display);

    const display = useDisplayData()?.filter(b => b.bucket !== undefined);

    const [weights, setWeights] = useState<Record<number, string>>(() => {
        const initialState: Record<number, string> = {};

        display?.forEach(d => {
            initialState[d.id] = '';
        });

        return initialState;
    });

    const getDisplayWeight = () => {
        let totalWeight = 0;
        Object.values(weights).forEach(w => {
            if (w) totalWeight += parseFloat(w.replace(',', '.'))
        });
        return totalWeight
    };

    const settlementWeights = useSettlementWeights();

    const lastUsed = settlementWeights?.lastUsed || 0;
    const freezerWeight = settlementWeights?.freezerWeight || 0;
    const deliveryWeigh = settlementWeights?.deliveryWeigh || 0;
    const displayWeight = getDisplayWeight();

    const usedSum = lastUsed - (freezerWeight + displayWeight) + deliveryWeigh;

    const [registerValuse, setRegisterValues] = useState<RegisterValues>({
        receiptNum: 0,
        total: 0,
        card: 0,
        iceCreamNum: 0,
        kids: 0,
        lp: 0,
    });

    const [temperatures, setTemperatures] = useState<Temperatures>({
        freezer: 0,
        fridge: 0,
        display1: 0,
        display2: 0,
        display3: 0,
    })

    const [additionQuantities, setAdditionQuantities] = useState<Record<number, number>>({});
    const [subCup, setSubCup] = useState(0);
    const [subBowl, setSubBowl] = useState(0);

    const allAdditions = useLiveQuery(() => db.additions.toArray(), []);

    const totalExtraScoops = allAdditions?.reduce((sum, addition) => {
        const qty = additionQuantities[addition.id] || 0;
        return sum + (qty * addition.scoops);
    }, 0) || 0;

    const portions = registerValuse.iceCreamNum + registerValuse.kids / 2 + registerValuse.lp + totalExtraScoops;
    const averagePortion = portions === 0 ? 0 : (1000 * usedSum) / portions;


    const getPage = () => {
        const pages: Record<RecordingPage, JSX.Element> = {
            [RecordingPage.Display]: <DisplayPage
                display={display}
                weights={weights}
                freezerSum={freezerWeight}
                displaySum={displayWeight}
                usedSum={usedSum}
                setWeights={setWeights}
            />,
            [RecordingPage.Coffe]: <AdditionsSelectionPage
                additions={allAdditions || []}
                quantities={additionQuantities}
                setQuantities={setAdditionQuantities}
                subCup={subCup}
                setSumCup={setSubCup}
                subBowl={subBowl}
                setSumBowl={setSubBowl}
                extraScoops={totalExtraScoops}
            />,
            [RecordingPage.Register]: <RegisterPage
                values={registerValuse}
                setValues={setRegisterValues}
                averagePortion={averagePortion}
            />,
            [RecordingPage.Tempheretures]: <TemperaturesPage
                values={temperatures}
                setValues={setTemperatures}
            />,
        };
        return pages[currentPage]
    }

    const getSmsButtonLabel = () => {
        const sms = "Pobierz SMS: ";
        switch (currentPage) {
            case RecordingPage.Display: return sms + "Witryna";
            case RecordingPage.Coffe: return sms + "Dodatki";
            case RecordingPage.Register: return sms + "Kasa";
            case RecordingPage.Tempheretures: return sms + "Temperatury";
            default: return "Pobierz SMS";
        }
    };

    const handleGenerateSms = () => {
        const getSmsFunc = () => {
            switch (currentPage) {
                case RecordingPage.Display: return copyFreezerToClipboard();
                case RecordingPage.Coffe: return copyAdditionsToClipboard();
                case RecordingPage.Register: return copySettlementToClipboard();
                case RecordingPage.Tempheretures: return copyTemperaturesToClipboard();
                default: return undefined;
            }
        }
        getSmsFunc()?.catch(() => showMessage("Wystąpił błąd!"))
    };

    return (
        <>
            {done !== true && <Block strong className="space-y-4">
                <p className="text-gray-600">Wypełnij dane, żeby przejść dalej</p>
                <Button
                    large
                    raised
                    onClick={() => setIsDialogOpen(true)}
                    className='rounded-xl shadow-sm'
                >
                    Zatwierdź rozliczenie
                </Button>
            </Block>}

            <Block strong className="mb-4">
                <PageBar
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                />
            </Block>

            {done !== true ? (
                <div className="mb-16">{getPage()}</div>
            ) : (
                <Block strong inset className="flex flex-col items-center justify-center py-12 text-center mt-2 rounded-2xl">
                    <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6">
                        <CheckCircle2 size={40} strokeWidth={2.5} />
                    </div>

                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Zmiana zamknięta!</h2>
                    <p className="text-gray-500 mb-8 px-4 leading-relaxed">
                        Dzisiejsze rozliczenie zostało już pomyślnie zapisane w bazie danych.
                    </p>

                    <div className="w-full pt-6 border-t border-gray-100 flex flex-col items-center">
                        <span className="text-xs font-bold tracking-wider text-gray-400 uppercase mb-4">
                            Raportowanie
                        </span>

                        <Button
                            large
                            outline
                            className="rounded-xl flex items-center justify-center gap-2 border-2 max-w-xs w-full"
                            onClick={handleGenerateSms}
                        >
                            <MessageSquare size={20} />
                            <span>{getSmsButtonLabel()}</span>
                        </Button>
                    </div>
                </Block>
            )}

            <Dialog
                opened={isDialogOpen}
                onBackdropClick={() => setIsDialogOpen(false)}
                content={
                    <div className="flex flex-col items-center pt-2">
                        <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-4">
                            <CheckCircle2 size={32} strokeWidth={2.5} />
                        </div>

                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                            To już wszystko?
                        </h3>
                        <p className="text-sm text-gray-500 text-center mb-6 leading-relaxed">
                            Wprowadź swoje imię, abyśmy wiedzieli, kto zamknął dzisiejszą zmianę.
                        </p>

                        <div className="w-full">
                            <input
                                type="text"
                                placeholder="Twoje imię..."
                                value={settlerName ?? ''}
                                onChange={(e) => setSettlerName(e.target.value)}
                                className="w-full text-center px-4 py-3 bg-gray-100 border-2 border-transparent focus:bg-white focus:border-primary rounded-xl outline-none transition-all font-semibold text-gray-800 text-lg placeholder:font-normal placeholder:text-gray-400"
                            />
                        </div>
                    </div>
                }
                buttons={
                    <>
                        <DialogButton
                            className="text-gray-500 active:bg-gray-100"
                            onClick={() => setIsDialogOpen(false)}
                        >
                            Wracam
                        </DialogButton>
                        <DialogButton
                            strong
                            onClick={handleSettle}
                            disabled={settlerName.trim() === ""}
                        >
                            Rozliczam
                        </DialogButton>
                    </>
                }
            />
        </>
    );
}