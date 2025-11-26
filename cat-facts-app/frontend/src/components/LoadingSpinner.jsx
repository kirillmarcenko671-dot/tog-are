const LoadingSpinner = () => {
  return (
    <div className="loading-container">
      <div className="cat-spinner">
        <div className="dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
      <p>Ищем интересные факты о кошках...</p>
    </div>
  )
}

export default LoadingSpinner
