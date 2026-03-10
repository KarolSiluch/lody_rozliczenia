import { useState, type JSX } from 'react';
import {
	Navbar,
	Link,
	Panel,
	Page,
	Block,
	MenuList,
	MenuListItem
} from 'konsta/react';

import { IceCream, Bird, Snowflake, ClipboardCopy, Store, Menu, BanknoteArrowDown, Notebook, CalendarDays, Coffee, DatabaseBackup } from 'lucide-react';
import { PageType } from '../types';

interface HeaderProps {
	page: PageType
	changePage: (type: PageType) => void
}

export default function Header({ page, changePage }: HeaderProps) {
	const [leftPanelOpened, setLeftPanelOpened] = useState(false);

	const pageConfig: Record<PageType, { title: string; media: JSX.Element }> = {
		[PageType.Display]: { title: "Witryna", media: <Store /> },
		[PageType.Freezer]: { title: "Mroźnia", media: <Snowflake /> },
		[PageType.Recording]: { title: "Rozliczenie", media: <BanknoteArrowDown /> },
		[PageType.Delivery]: { title: "Dostawa", media: <ClipboardCopy /> },
		[PageType.Flavours]: { title: "Smaki", media: <Bird /> },
		[PageType.Backup]: { title: "Backup", media: <DatabaseBackup/>},
		[PageType.DayHistory]: { title: "Historia Dnia", media: <Notebook /> },
		[PageType.History]: { title: "Historia", media: <CalendarDays /> },
		[PageType.Coffee]: { title: "Dodatki", media: <Coffee /> }
	};

	return <>
		<Navbar
			title={pageConfig[page].title}

			left={
				<Link
					iconOnly
					onClick={() => setLeftPanelOpened(true)}
					className="mr-2"
				>
					<Menu strokeWidth={2.5} />
				</Link>
			}
			right={
				<IceCream strokeWidth={2.5} />
			}
		/>
		<Panel
			className="min-w-[65%] w-max"
			side="left"
			opened={leftPanelOpened}
			onBackdropClick={() => setLeftPanelOpened(false)}
		>
			<Page>
				<Navbar
					title="Panel sterowania"
				/>
				<Block>
					<MenuList>
						{Object.values(PageType).map(t => <MenuListItem
							key={t}
							active={t === page}
							onClick={() => {
								changePage(t);
								setLeftPanelOpened(false);
							}}
							{...pageConfig[t]}
						/>)}
					</MenuList>
				</Block>
			</Page>
		</Panel>
	</>
}