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
} from 'konsta/react';
import { IceCreamType, type FlavourRecord } from './types';
import { motion, AnimatePresence } from 'framer-motion';
import { addFlavour, deleteFlavour, updateName, useSearchResults } from './db/flavours';
import { getTypeIcon, getTypeName } from './support';
import { SearchX, Trash2, Plus } from 'lucide-react';

interface FlavoursProps {
	showMessage: (message: string) => void
}

export default function Flavours({ showMessage }: FlavoursProps) {
	const [name, setName] = useState('');
	const [type, setType] = useState<IceCreamType>(IceCreamType.Milky);

	const [editingId, setEditingId] = useState<number | null>(null);

	const [sheetOpened, setSheetOpened] = useState(false);
	const [searchQuery, setSearchQuery] = useState('');

	const searchResults = useSearchResults(searchQuery);


	const openAddSheet = () => {
		setEditingId(null);
		setName('');
		setType(IceCreamType.Milky);
		setSheetOpened(true);
	};

	const openEditSheet = (item: FlavourRecord) => {
		setEditingId(item.id!);
		setName(item.name);
		setType(item.type);
		setSheetOpened(true);
	};

	const handleSaveFlavour = async () => {
		if (name.trim() === '') {
			showMessage("Nazwa nie może być pusta!");
			return;
		};

		if (editingId) {
			updateName(editingId, name)
				.then(() => showMessage("Dodano nowy smak!"))
				.catch(() => showMessage("Zaktualizowano smak!"));
		} else {
			addFlavour(name, type)
				.then(() => showMessage("Poprawnie dodano smak!"))
				.catch(() => showMessage("Coś poszło nie tak!"));
		}
		setSheetOpened(false);
	};

	const handleDelete = async () => {
		if (!editingId) return;
		deleteFlavour(editingId)
			.then(() => showMessage("Usunięto smak!"))
			.catch(() => showMessage("Coś poszło nie tak!"));
		setSheetOpened(false);
	};

	const milkyFlavours = searchResults?.filter(f => f.type === IceCreamType.Milky) ?? [];
	const sorbetFlavours = searchResults?.filter(f => f.type === IceCreamType.Sorbet) ?? [];

	const renderFlavourList = (title: string, items: FlavourRecord[]) => {
		if (items.length === 0) return null;
		return (
			<Block>
				<BlockTitle className="text-left px-0! mb-2!">{title} ({items.length})</BlockTitle>
				<List strong inset className="my-0! mb-6!">
					<AnimatePresence initial={false}>
						{items.map(f => (
							<motion.div
								key={f.id}
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0, height: 0 }}
							>
								<ListItem
									title={<span className="font-semibold text-base">{f.name}</span>}
									media={getTypeIcon(f.type)}
									footer={"Ostatnia dostawa: " + (f.lastDelivery?.toLocaleDateString('pl-PL') ?? "Nigdy")}
									onClick={() => openEditSheet(f)}
									className="py-1 cursor-pointer active:bg-gray-200"
								/>
							</motion.div>
						))}
					</AnimatePresence>
				</List>
			</Block>
		);
	};

	return (
		<>
			<Block strong className="space-y-4">
				<p className="text-gray-600">Zarządzaj bazą smaków lodów.</p>
				<Button large raised onClick={openAddSheet} className='rounded-xl'>
					<Plus size={20} className="mr-2" /> Dodaj nowy smak
				</Button>
			</Block>

			<Block strong className="py-2!">
				<Searchbar
					placeholder="Szukaj smaku..."
					value={searchQuery}
					onInput={(e) => setSearchQuery(e.currentTarget.value)}
					onClear={() => setSearchQuery('')}
					disableButton={false}
				/>
			</Block>

			<Block className="flex-1 overflow-y-auto touch-pan-y mb-12 px-0!">
				{renderFlavourList("Mleczne", milkyFlavours)}
				{renderFlavourList("Sorbety", sorbetFlavours)}

				{searchQuery && searchResults?.length === 0 && (
					<List strong inset>
						<ListItem
							title="Nic nie znaleziono"
							media={<SearchX className="text-gray-400" />}
						/>
					</List>
				)}
			</Block>

			<Sheet
				className="bg-stone-100"
				opened={sheetOpened}
				onBackdropClick={() => setSheetOpened(false)}
			>
				<Toolbar top className="shrink-0 mt-2">
					<div className="title font-bold text-lg">
						{editingId ? "Edytuj smak" : "Nowy smak lodów"}
					</div>
				</Toolbar>

				<div className='pb-8 safe-areas overflow-y-auto max-h-[85vh]'>
					<BlockTitle>Dane podstawowe</BlockTitle>
					<List strong inset>
						<ListInput
							label="Nazwa smaku"
							type="text"
							placeholder="np. Pistacja Premium"
							value={name}
							onChange={(e) => setName(e.target.value)}
						/>
					</List>
					{!editingId && <>
						<BlockTitle>Rodzaj</BlockTitle>
						<List strong inset>
							<ListItem
								label
								title={getTypeName(IceCreamType.Milky)}
								media={<Radio checked={type === IceCreamType.Milky}
									onChange={() => setType(IceCreamType.Milky)}
								/>}
							/>
							<ListItem
								label
								title={getTypeName(IceCreamType.Sorbet)}
								media={<Radio checked={type === IceCreamType.Sorbet}
									onChange={() => setType(IceCreamType.Sorbet)}
								/>}
							/>
						</List>
					</>}

					<Block className="mt-6 flex flex-col gap-3">
						<Button
							large
							raised
							onClick={handleSaveFlavour}
							disabled={!name.trim()}
							className='rounded-xl shadow-sm'
						>
							{editingId ? "Zapisz zmiany" : "Dodaj do bazy"}
						</Button>

						{editingId && (
							<Button
								large
								outline
								onClick={handleDelete}
								className="text-red-500 border-red-500 rounded-xl"
							>
								<Trash2 size={20} className="mr-2" /> Usuń smak
							</Button>
						)}
					</Block>
				</div>
			</Sheet>
		</>
	);
}