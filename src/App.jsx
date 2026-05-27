import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './components/header/navBar.jsx'
import Cover from './components/cover/cover.jsx'
import Info from './components/content/info.jsx'
import Asides from './asides.jsx'
import Contact from './components/contact/contact.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <NavBar />
      <Cover />
      <Asides />
      <Contact />
    </>
  )
}

export default App
