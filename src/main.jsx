import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'  
import VocabPage from './components/vocabulary/vocabPage'
import SavedWords from './components/SavedWords';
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
  },
  {
    path:"/saved-words",
    element:<SavedWords/>
  }
])



createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <LevelProvider>
      <RouterProvider router={router}/>
    </LevelProvider>
    
  </StrictMode>
)
