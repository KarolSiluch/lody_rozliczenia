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
	Stepper
} from 'konsta/react';
import { AdditionType, type Addition, type AdditionRecord } from '../types';
import { addAddition, deleteAddition, updateAddition, useSearchResults } from '../db/additions';
import { getAdditionIcon, getAdditionName } from '../support';
import { SearchX, Trash2 } from 'lucide-react';

interface AdditionsProps {
	showMessage: (message: string) => void
}

export default function Additions({ showMessage }: AdditionsProps) {

	const [name, setName] = useState('');
	const [type, setType] = useState<AdditionType>(AdditionType.Coffe);
	const [scoops, setScoops] = useState<number>(0);

	const [editingId, setEditingId] = useState<number | null>(null);

	const [sheetOpened, setSheetOpened] = useState(false);
	const [searchQuery, setSearchQuery] = useState('');

	const searchResults = useSearchResults(searchQuery);


	const openAddSheet = () => {
		setEditingId(null);
		setName('');
		setType(AdditionType.Coffe);
		setScoops(0);
		setSheetOpened(true);
	};

	const openEditSheet = (item: AdditionRecord) => {
		setEditingId(item.id);
		setName(item.name);
		setType(item.type);
		setScoops(item.scoops);
		setSheetOpened(true);
	};

	const handleSaveAddition = () => {
		const newItem: Addition = { name, type, scoops };
		if (editingId) {
			updateAddition(editingId, newItem)
				.then(() => showMessage("Zaktualizowano dodatek: " + name))
				.catch(() => showMessage("Coś poszło nie tak"));
		} else {
			addAddition(newItem)
				.then(() => showMessage("Dodano dodatek: " + name))
				.catch(() => showMessage("Coś poszło nie tak"));
		}
		setSheetOpened(false);
		setName('');
		setType(AdditionType.Coffe);
		setScoops(0);
	};

	const handleDeleteAddition = () => {
		if (!editingId) return;
		deleteAddition(editingId)
			.then(() => showMessage("Usunięto dodatek: " + name))
			.catch(() => showMessage("Coś poszło nie tak"));
		setSheetOpened(false);
	};

	const coffeeAdditions = searchResults?.filter(f => f.type === AdditionType.Coffe) || [];
	const toppingAdditions = searchResults?.filter(f => f.type === AdditionType.Topping) || [];

	const renderAdditionsList = (title: string, items: typeof searchResults) => {
		if (!items || items.length === 0) return null;

		return (<>
			<BlockTitle className="text-left">{title} ({items.length})</BlockTitle>
			<Block className="mb-6 px-0!">
				<List strong inset className="my-2!">
					{items.map(f => (
						<ListItem
							onClick={() => openEditSheet(f)}
							title={<span className="font-semibold text-base">{f.name}</span>}
							header={getAdditionName(f.type)}
							media={getAdditionIcon(f.type)}
							after={
								<div className="flex items-center space-x-2">
									<div className="flex flex-col items-end min-w-17.5">
										<span className="text-2xs uppercase text-gray-500 font-medium mb-0.5">
											Porcje lodów
										</span>
										<h1 className="w-12 text-right text-lg font-bold text-stone-800">
											{f.scoops}
										</h1>
									</div>
								</div>
							}
						/>
					))}
				</List>
			</Block>
		</>);
	};

	return <>
		<Block strong className="space-y-4">
			<p className="text-gray-600">Zarządzaj swoją bazą dodatków.</p>
			<Button
				large
				raised
				onClick={openAddSheet}
				className='rounded-xl shadow-sm'
			>
				Dodaj nowy dodatek
			</Button>
		</Block>

		<Block strong className="space-y-4">
			<p className="text-gray-600">Znajdź smak po nazwie.</p>
			<Searchbar
				placeholder="Wpisz nazwę..."
				value={searchQuery}
				onInput={(e) => setSearchQuery(e.currentTarget.value)}
				onClear={() => setSearchQuery('')}
				disableButton={false}
			/>
		</Block>

		<Block className="flex-1 overflow-y-auto touch-pan-y mb-12 px-0!">
			{renderAdditionsList("Kawy", coffeeAdditions)}
			{renderAdditionsList("Polewy i inne", toppingAdditions)}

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
					{editingId ? "Edytuj dodatek" : "Dodaj nowy dodatek"}
				</div>
			</Toolbar>

			<div className='pb-8 overflow-y-auto max-h-[80vh] safe-areas'>
				<BlockTitle>Dane dodatku</BlockTitle>
				<List strong inset>
					<ListInput
						label="Nazwa dodatku"
						type="text"
						placeholder="Np. Kawa Mrożona..."
						value={name}
						onChange={(e) => setName(e.target.value)}
					/>

					<ListItem
						title={<span className="font-medium">Ilość porcji lodów</span>}
						after={
							<Stepper
								rounded
								value={scoops}
								onMinus={() => setScoops(s => Math.max(0, s - 1))}
								onPlus={() => setScoops(s => s + 1)}
							/>
						}
					/>
				</List>

				{!editingId && <>
					<BlockTitle>Wybierz kategorię</BlockTitle>
					<List strong inset>
						<ListItem
							label
							title={getAdditionName(AdditionType.Coffe)}
							media={
								<Radio
									component="div"
									checked={type === AdditionType.Coffe}
									onChange={() => setType(AdditionType.Coffe)}
								/>
							}
						/>
						<ListItem
							label
							title={getAdditionName(AdditionType.Topping)}
							media={
								<Radio
									component="div"
									checked={type === AdditionType.Topping}
									onChange={() => setType(AdditionType.Topping)}
								/>
							}
						/>
					</List>
				</>}

				<Block className="mb-4 flex flex-col gap-3">
					<Button
						large
						raised
						onClick={handleSaveAddition}
						className='rounded-xl shadow-sm'
						disabled={name.trim() === ''}
					>
						{editingId ? "Zapisz zmiany" : "Dodaj do bazy"}
					</Button>

					{editingId && (
						<Button
							large
							outline
							onClick={handleDeleteAddition}
							className='rounded-xl border-red-500 text-red-500'
						>
							<Trash2 size={20} className="mr-2" />
							Usuń dodatek
						</Button>
					)}
				</Block>
			</div>
		</Sheet>
	</>;
}
