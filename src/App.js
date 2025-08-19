import './App.css';
import Ballot from './Components/Ballot/Ballot';

function App() {
  return (
    <div className="App">
      <div className="app-container">
        <header className="app-header">
          <h1 className="app-title">Movie Awards 2021</h1>
          <p className="app-subtitle">Select your favorites in each category</p>
        </header>
        <main className="app-main">
          <Ballot />
        </main>
      </div>
    </div>
  );
}

export default App;
