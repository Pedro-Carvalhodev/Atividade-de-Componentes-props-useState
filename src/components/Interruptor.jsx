function Interruptor({ligado, onClick}) {
    return(
    <button className="botao-interruptor" onClick={onClick}>
      {ligado ? "Ligado" : "Desligado"}
    </button>
    )
}


export default Interruptor;