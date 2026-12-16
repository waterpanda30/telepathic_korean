import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'  
import VocabPage from './components/vocabulary/vocabPage'
import {LevelProvider} from './LevelContext';
import './index.css'
import App from './App.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/vocabulary/:category",
    element:<VocabPage/>,
  }
])



createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <LevelProvider>
      <RouterProvider router={router}/>
    </LevelProvider>
    
  </StrictMode>,
)
