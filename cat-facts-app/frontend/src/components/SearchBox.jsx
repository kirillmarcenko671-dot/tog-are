import { useState } from 'react'

const SearchBox = ({ onSearch }) => {
  const [inputValue, setInputValue] = useState('')

  const handleInputChange = (e) => {
    const value = e.target.value
    setInputValue(value)
    onSearch(value)
  }

  const clearSearch = () => {
    setInputValue('')
    onSearch('')
  }

  return (
    <div className="search-container">
      <div className="search-box">
        <input
          type="text"
          placeholder="Поиск фактов о кошках..."
          value={inputValue}
          onChange={handleInputChange}
          className="search-input"
        />
        {inputValue && (
          <button onClick={clearSearch} className="clear-button">
            ×
          </button>
        )}
      </div>
    </div>
  )
}

export default SearchBox
