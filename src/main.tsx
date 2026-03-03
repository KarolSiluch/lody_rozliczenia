import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import LodyApp from './App.tsx'
import { App as KonstaApp, Page } from 'konsta/react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Freezer from './freezer/Freezer.tsx'


createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<KonstaApp theme="ios" safeAreas>
			<Page className='bg-blue-50'>
				<BrowserRouter>
					<Routes>
						<Route path='/' element={<LodyApp />} />
						<Route path='/freezer' element={<Freezer />} />
					</Routes>
				</BrowserRouter>
			</Page>
		</KonstaApp>
	</StrictMode>
)
