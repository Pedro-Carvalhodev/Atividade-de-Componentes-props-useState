import './App.css'
import Saudacao from "./components/Saudacao"
import Perfil from "./components/Perfil"
import Contador from "./components/Contador"
import Interruptor from "./components/Interruptor"
import { useState } from 'react';

function App() {

  const [ligado, setLigado] = useState(false)
  const [numero, setNumero] = useState(0)

   function aumentar() {
    setNumero(numero + 1);
  }

  function alternar() {
    setLigado(!ligado);
  }

  return (
    <div>
      <Saudacao />

      <Perfil nome="Maria" />
      <Perfil nome="João" />

      <div>
        <Contador numero= {numero} onClick={aumentar} />
      </div>

      <div>
        <Interruptor ligado={ligado} onClick={alternar} />
      </div>

    </div>
  )
}

export default App