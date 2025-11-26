import { useState, useEffect } from 'react'
import CatFactCard from './components/CatFactCard'
import LoadingSpinner from './components/LoadingSpinner'
import SearchBox from './components/SearchBox'
import './App.css'

const emojis = ['😸', '😹', '😺', '😻', '😼', '😽', '😾', '😿', '🙀']

const mockFacts = [
  { id: 1, fact: "Cats can rotate their ears 180 degrees.", length: 47 },
  { id: 2, fact: "A group of cats is called a clowder.", length: 41 },
  { id: 3, fact: "Cats spend approximately 30% of their waking hours grooming themselves.", length: 78 },
  { id: 4, fact: "The oldest known pet cat existed 9,500 years ago.", length: 50 },
  { id: 5, fact: "Cats have a special reflective layer in their eyes called the tapetum lucidum.", length: 85 }
]

function App() {
  const [facts, setFacts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    setTimeout(() => {
      setFacts(mockFacts)
      setLoading(false)
    }, 1000)
  }, [])

  const handleSearch = (term) => {
    setSearchTerm(term)
  }

  const getRandomFact = () => {
    const randomFact = mockFacts[Math.floor(Math.random() * mockFacts.length)]
    alert(`Случайный факт: ${randomFact.fact}`)
  }

  const filteredFacts = facts.filter(fact => 
    fact.fact.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="App">
      <header className="app-header">
        <h1>🐱 Интересные факты о кошках!</h1>
      </header>

      <div className="app-controls">
        <SearchBox onSearch={handleSearch} />
        <button onClick={getRandomFact} className="random-fact-btn">
          Случайный факт
        </button>
      </div>

      <main className="facts-container">
        {loading ? (
          <LoadingSpinner />
        ) : filteredFacts.length > 0 ? (
          <div className="facts-grid">
            {filteredFacts.map((fact, index) => (
              <CatFactCard 
                key={fact.id} 
                fact={fact} 
                index={index}
                emojis={emojis}
              />
            ))}
          </div>
        ) : (
          <div className="no-facts">
            <p>Факты не найдены</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
