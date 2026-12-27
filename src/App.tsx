import './App.css'
import { useRoutes } from 'react-router-dom'
import AppRoutes from './routes'
import GestionDefilement from './components/Commun/GestionDefilement'

function App() {
  const elements = useRoutes(AppRoutes);

  return (
    <>
      <GestionDefilement />
      {elements}
    </>
  )
}

export default App
