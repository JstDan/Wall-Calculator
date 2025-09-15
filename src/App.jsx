import './App.css';
import './calculatorWalls';
import WallCalculator from './calculatorWalls';

function App() {
  return (
    <div className="App">
      <h1>Wall Calculator</h1>
      <p>Here would be calculated the dimensions of the walls </p>
      <WallCalculator />
    </div>
  )
}

export default App;