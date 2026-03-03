import { useState } from 'react';
import {
	Navbar,
	Link,
	Panel,
	Page,
	Block,
	MenuList,
	MenuListItem
} from 'konsta/react';

import { List as IconList } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Header() {
	const navigate = useNavigate()
	const [leftPanelOpened, setLeftPanelOpened] = useState(false);
	const location = useLocation().pathname;
	return <>
		<Navbar
			title="Lody Prawdziwe"

			left={
				<Link
					iconOnly
					onClick={() => setLeftPanelOpened(true)}
					className="mr-2"
				>
					<IconList size={24} strokeWidth={2.5} />
				</Link>
			}
		/>
		<Panel
			side="left"
			opened={leftPanelOpened}
			onBackdropClick={() => setLeftPanelOpened(false)}
		>
			<Page>
				<Navbar
					title="Panel sterowania"
				/>
				<Block className="space-y-2">
					<p>Opcje do wyboru.</p>
					<MenuList>
						<MenuListItem
							title='Smaki'
							active={location === '/'}
							onClick={() => navigate('/')}
						>
						</MenuListItem>
						<MenuListItem
							title='Mroźnia'
							active={location === '/freezer'}
							onClick={() => navigate('/freezer')}
						>
						</MenuListItem>
					</MenuList>
				</Block>
			</Page>
		</Panel>
	</>
}