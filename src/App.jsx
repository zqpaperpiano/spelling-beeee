import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './screens/Home'
import { FlashcardProvider } from './contexts/FlashcardContext'
import NewSet from './screens/NewSet'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="h-screen w-screen flex flex-col">
      <BrowserRouter>
        <FlashcardProvider>
          <Routes>
            <Route path="/" element={<Home />} /> 
            <Route path="/newSet" element={<NewSet />} />
          </Routes>
        </FlashcardProvider>
      </BrowserRouter>
    </div>
  )
}

export default App
