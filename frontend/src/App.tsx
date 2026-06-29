
import './App.css'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Home from './pages/landingpage'
import { createContext, useEffect } from 'react'
import { SocketInit } from './services/Socket.service'


export const socketContext = createContext(null)
function App() {

  useEffect(() => {
    return SocketInit()
  },[])

  return (
    <BrowserRouter>
      <socketContext.Provider value={{}}>
        <Routes>
          <Route path='/' element={<Home/>}/>
        </Routes>
      </socketContext.Provider>
    </BrowserRouter>
  )
}

export default App
