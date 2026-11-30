function PortfolioError({ onRetry }) {
  return (
    <main className="error-page">
      <div className="error-card">
        <p className="modal-kicker">Portfolio unavailable</p>
        <h1>We could not reach the portfolio service.</h1>
        <p>The page is safe to use, but project data is temporarily unavailable.</p>
        <button type="button" onClick={onRetry}>Try again</button>
      </div>
    </main>
  );
}

export default PortfolioError;
