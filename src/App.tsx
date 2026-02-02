import { Home } from "./features/Home"
import { Trends } from "./features/Trends/ui"
import { Header } from "./widgets/Header"
import './App.module.scss' // Импортируем стили
import { Movies } from "./features/Movies/ui"

function App() {
  return (
    <div className="layout">
      <Header />
      <Home />
      <Trends />
      <Movies />
    </div>
  )
}

export default App