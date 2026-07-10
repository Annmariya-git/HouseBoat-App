import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AddHouseboat from './Components/AddHouseboat'
import SearchHouseboat from './Components/SearchHouseboat'
import DeleteHouseboat from './Components/DeleteHouseboat'
import ViewAllHouseboat from './Components/ViewAllHouseboat'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<AddHouseboat />}/>
        <Route path='/Search' element={<SearchHouseboat />}/>
        <Route path='/Delete' element={<DeleteHouseboat />}/>
        <Route path='/View' element={<ViewAllHouseboat />}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
