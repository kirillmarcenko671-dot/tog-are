import React from 'react'

const CatFactCard = ({ fact, index, emojis }) => {
  const getRandomCatEmoji = () => {
    return emojis[index % emojis.length]
  }

  const calculateTextLength = (text) => {
    if (text.length < 100) return 'short'
    if (text.length < 200) return 'medium'
    return 'long'
  }

  const textClass = calculateTextLength(fact.fact)

  return (
    <div className="fact-card">
      <div className="fact-emoji">{getRandomCatEmoji()}</div>
      <div className="fact-content">
        <p className={`fact-text ${textClass}`}>{fact.fact}</p>
        <div className="fact-meta">
          <span className="fact-length">
            Длина: {fact.fact.length} символов
          </span>
          <span className="fact-number">
            #{index + 1}
          </span>
        </div>
      </div>
    </div>
  )
}

export default CatFactCard