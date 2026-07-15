function Contador({ numero, onClick }) {
  return (
    <button className="botao-contador" onClick={onClick}>
      {numero}
    </button>
  )
}

export default Contador;