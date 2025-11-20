import { useState } from 'react'
import './App.css'

function App() {
  const [elementos, setelementos] = useState([]);
  const [entradav, setentradav] = useState('');

  const actualizarEstado = (e) => {
    setentradav(e.target.value);
  }

  const Agregarelemento = (e) => {
    e.preventDefault();
    if (entradav.trim()) {
      setelementos([...elementos, { id: Date.now(), text: entradav }]);
      setentradav('');
    }
  }

  const Borrarelemento = (id) => {
    setelementos(elementos.filter(elemento => elemento.id !== id));
  }

  return (
    <div>
      <h1 class="text-[#ffffff] p-4 ">Proyecto Práctico Integrador MCA</h1>
      <form onSubmit={Agregarelemento} class="max-w-sm mx-auto">
        <input
         class ='px-3 py-2.5 text-lg font-bold rounded-lg border focus:outline focus:outline-2 focus:outline-offset-2 bg-[#ffffff] text-[#856e6e] focus:outline-[#aaaaaa]'
          type="text"
          value={entradav}
          onChange={actualizarEstado}
        />

            <button class ='hover:bg-sky-700 bg-brand box-border border border-transparent shadow-xs' type="submit">Agregar</button>
      
      </form>
      <div>
         < h2 class="text-2xl font-bold text-white mb-4">Lista</h2>
      </div>
     <div class="flex items-center justify-center">
     <div>
      <ul  class="list-disc">
        {elementos.map(elemento => (
          <li class="text-white" key={elemento.id}>
            {elemento.text}
            <button  class="text-gray-800" onClick={() => Borrarelemento(elemento.id)}>Borrar</button>
          </li>
        ))}
      </ul>
      </div>
      </div>
    </div>
  )
}

export default App
