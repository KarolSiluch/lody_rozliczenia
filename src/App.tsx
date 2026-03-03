import { useState } from 'react';
import {
	List,
	ListInput,
	ListItem,
	Button,
	Block,
	BlockTitle,
	Radio,
	Sheet,
	Toolbar,
	Searchbar,
	Toast
} from 'konsta/react';
import { IceCreamType } from './types';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './header/header';
import { addFlavour, useSearchResults } from './db/flavours';

export default function LodyApp() {
	const [name, setName] = useState('');
	const [type, setType] = useState<IceCreamType>(IceCreamType.Milky);

	const [sheetOpened, setSheetOpened] = useState(false);
	const [searchQuery, setSearchQuery] = useState('');

	const [toastOpened, setToastOpened] = useState(false)

	const searchResults = useSearchResults(searchQuery);

	const handleAddFlavour = async () => {
		const result = await addFlavour(name, type);
		if (result.success) {
			setSheetOpened(false);
			setName('');
		} else {
			setToastOpened(true);
			setTimeout(() => {
				setToastOpened(false);
			}, 2000);
		}
	};

	return (
		<>
			<Header />

			<Block strong className="space-y-4">
				<p>Zarządzaj swoją bazą smaków lub wyszukaj konkretny produkt.</p>
				<Button
					large
					raised onClick={() => setSheetOpened(true)}
					className='rounded-xl'
				>
					Dodaj nowy smak
				</Button>
			</Block>

			<Block strong className="space-y-4">
				<p>Zarządzaj smak po nazwie.</p>
				<Searchbar
					placeholder="Wpisz nazwę..."
					value={searchQuery}
					onInput={(e) => setSearchQuery(e.currentTarget.value)}
					onClear={() => setSearchQuery('')}
					disableButton={false}
				/>
			</Block>

			<BlockTitle>Dostępne smaki ({searchResults?.length || 0})</BlockTitle>
			<div className="flex-1 overflow-y-auto touch-pan-y mb-8">
				<List strong inset>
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
									media={f.type === IceCreamType.Milky ? '🥛' : '🍓'}
									onClick={() => setSheetOpened(false)}
								/>
							</motion.div>
						))}
					</AnimatePresence>
					{searchQuery && searchResults?.length === 0 && (
						<ListItem title="Nic nie znaleziono 🔍" />
					)}
				</List>
			</div>
			<Sheet
				className="bg-stone-100"
				opened={sheetOpened}
				onBackdropClick={() => setSheetOpened(false)}
			>
				<Toolbar top className="shrink-0 mt-4">
					<div className="title font-bold text-lg">Dodaj nowy smak</div>
				</Toolbar>
				<div className='mb-20'>
					<List strong inset>
						<ListInput
							label="Nazwa smaku"
							type="text"
							placeholder="Np. Wanilia z Madagaskaru"
							value={name}
							onChange={(e) => setName(e.target.value)}
						/>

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
							raised onClick={handleAddFlavour}
							className='rounded-xl'
						>
							Dodaj do bazy
						</Button>
					</Block>
				</div>
			</Sheet>

			<Toast
				position="center"
				opened={toastOpened}
				button={
					<Button
						rounded
						clear
						small
						inline
						onClick={() => setToastOpened(false)}
					>
						Close
					</Button>
				}
			>
				<div className="shrink">Błąd przy dodawaniu!</div>
			</Toast>
		</>
	);
}
