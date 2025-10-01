import { TypePage } from "./pages/TypePage"
import './App.css'
import Header from "./components/Header"

function App() {
  return (
    <section style={{
      background: '#242323ff',
      width: '100vw',
      height: '100vh'
    }}>
      <Header />
      <TypePage />
    </section>
  )
  
}

export default App
