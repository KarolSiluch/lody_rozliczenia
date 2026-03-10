import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import LodyApp from './LodyApp.tsx'
import { App as KonstaApp, Page } from 'konsta/react'



createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<KonstaApp theme="ios" safeAreas className='overscroll-y-contain'>
			<Page className='bg-blue-50'>
				<LodyApp />
			</Page>
		</KonstaApp>
	</StrictMode>
)
