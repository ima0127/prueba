import './App.css'
import NavBar from './components/header/navBar.jsx'
import Cover from './components/cover/cover.jsx'
import Info from './components/content/info.jsx'
import Asides from './asides.jsx'
import Contact from './components/contact/contact.jsx'
import Footer from './components/footer/footer.jsx'

function App() {
  return (
    <>
      <NavBar />
      <Cover />
      <Asides />
      <Contact />
      <Footer />
    </>
  )
}

export default App;

