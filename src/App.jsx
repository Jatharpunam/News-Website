import { useState } from 'react'
import './App.css'
import NewsApp from './components/NewsApp'

function App() {
  const [count, setCount] = useState(0)

  return (
    <NewsApp/>
  )
}

export default App
