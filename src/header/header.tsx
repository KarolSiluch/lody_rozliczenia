import React from 'react';
import { useState } from 'react';
import {
	Navbar,
	Link,
	Panel,
	Page,
	Block,
} from 'konsta/react';

import { List as IconList } from 'lucide-react';

export default function Header() {
	const [leftPanelOpened, setLeftPanelOpened] = useState(false);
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
				<Block className="space-y-4">
					<p>Here comes left panel.</p>
					<p>
						Lorem ipsum dolor sit amet, consectetur adipiscing elit.
						Suspendisse faucibus mauris leo, eu bibendum neque congue non. Ut
						leo mauris, eleifend eu commodo a, egestas ac urna. Maecenas in
						lacus faucibus, viverra ipsum pulvinar, molestie arcu. Etiam
						lacinia venenatis dignissim. Suspendisse non nisl semper tellus
						malesuada suscipit eu et eros. Nulla eu enim quis quam elementum
						vulputate. Mauris ornare consequat nunc viverra pellentesque.
						Aenean semper eu massa sit amet aliquam. Integer et neque sed
						libero mollis elementum at vitae ligula. Vestibulum pharetra sed
						libero sed porttitor. Suspendisse a faucibus lectus.
					</p>
				</Block>
			</Page>
		</Panel>
	</>
}