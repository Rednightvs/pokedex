export function LoadingState({ message = "Carregando pokémons..." }) {
  return (
    <div className="state-box loading-state">
      <div className="pokeball-spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}

export function ErrorState({ message = "Algo deu errado.", onRetry }) {
  return (
    <div className="state-box error-state">
      <p>⚠️ {message}</p>
      {onRetry && (
        <button onClick={onRetry} className="retry-button">
          Tentar novamente
        </button>
      )}
    </div>
  );
}
