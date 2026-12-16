const Fallback = ({ error /* , resetErrorBoundary */ }) => {
  return (
    <div>
      <h2>Something went wrong</h2>
      <p>{error.message}</p>
      <p>Please make a bug report to the admin</p>
      {/* <button onClick={resetErrorBoundary}>
        Try again
      </button> */}
    </div>
  );
};

export default Fallback;
