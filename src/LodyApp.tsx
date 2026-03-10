import { useEffect, useState, type JSX } from "react";
import { PageType } from "./types";
import Flavours from './App.tsx'
import Freezer from './freezer/Freezer.tsx'
import Delivery from './delivery/Delivery.tsx'
import ShopWindow from './ShopWindow/ShopWindow.tsx'
import Header from "./header/header.tsx";
import DayHistory from "./DayHistory/dayHistory.tsx";
import Recording from "./recording/Recording.tsx";
import { RestoreDatabase } from "./restoreDB/restoreDB.tsx";
import Additions from "./coffee/additions.tsx";
import SettlementPage from "./settlementHistory/settlementPage.tsx";
import { useIsSettlementToday } from "./db/recordings.ts";
import { Toast } from "konsta/react";

function ShowPage({ show, page }: { show: boolean, page: JSX.Element }) {
    return <div className={show ? 'block' : 'hidden'}>{page}</div>
}

export default function LodyApp() {
    const [toastMessage, setToastMessage] = useState("");
    const [toastOpened, setToastOpened] = useState(false);

    const showMessage = (message: string) => {
        setToastMessage(message);
        setToastOpened(true);
        setTimeout(() => setToastOpened(false), 2000);
    };

    const [currentPage, setCurrentPage] = useState<PageType>(PageType.Display);
    const [today, setToday] = useState(() => {
        const initDate = new Date();
        initDate.setHours(0, 0, 0, 0);
        return initDate;
    });

    useEffect(() => {
        const timer = setInterval(() => {
            const newDate = new Date();
            newDate.setHours(0, 0, 0, 0);

            setToday(oldDate => {
                if (oldDate.getDate() !== newDate.getDate()) return newDate;
                return oldDate;
            });
        }, 3600000);
        return () => clearInterval(timer);
    }, []);

    const done = useIsSettlementToday(today);

    return (<>
        <Header page={currentPage} changePage={setCurrentPage} />
        <ShowPage
            show={currentPage === PageType.Display}
            page={<ShopWindow done={done} showMessage={showMessage} />}
        />
        <ShowPage
            show={currentPage === PageType.Freezer}
            page={<Freezer done={done} showMessage={showMessage} />}
        />
        <ShowPage
            show={currentPage === PageType.Delivery}
            page={<Delivery done={done} showMessage={showMessage} />}
        />
        <ShowPage
            show={currentPage === PageType.Flavours}
            page={<Flavours showMessage={showMessage} />}
        />
        <ShowPage
            show={currentPage === PageType.DayHistory}
            page={<DayHistory done={done} today={today} showMessage={showMessage} />}
        />
        <ShowPage
            show={currentPage === PageType.Recording}
            page={<Recording done={done} showMessage={showMessage} />}
        />
        <ShowPage
            show={currentPage === PageType.Coffee}
            page={<Additions showMessage={showMessage} />}
        />
        <ShowPage
            show={currentPage === PageType.History}
            page={<SettlementPage />}
        />
        <ShowPage
            show={currentPage === PageType.Backup}
            page={<RestoreDatabase showMessage={showMessage} />}
        />
        <Toast position="center" opened={toastOpened}>{toastMessage}</Toast>
    </>)
}