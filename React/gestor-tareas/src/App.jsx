import './App.css';
import Counter from './components/Counter.jsx';

export default function App() {
  return (
    <main className="app">
      <h1>Contador Manual</h1>
      <p>Componente funcional:</p>
      <Counter initial={0} step={1} />
    </main>
  );
}
