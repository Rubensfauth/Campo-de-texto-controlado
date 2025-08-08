import { useState } from "react";
import "./FormularioSimples.css";

function FormularioSimples() {
  // Estado para armazenar o valor do input - começa vazio
  const [textoDigitado, setTextoDigitado] = useState("");

  // Função que é chamada toda vez que algo é digitado no input
  const handleInputChange = (event) => {
    // event.target.value contém o texto atual do input
    const novoTexto = event.target.value;
    setTextoDigitado(novoTexto);
  };

  // Função para limpar o campo
  const limparCampo = () => {
    setTextoDigitado("");
  };

  return (
    <div id="formulario-container">
      <div className="formulario-card">
        <h1 className="titulo-formulario">Campo de Texto Controlado</h1>

        <div className="input-group">
          <label htmlFor="campo-texto" className="input-label">
            Digite algo:
          </label>
          <input
            id="campo-texto"
            type="text"
            className="campo-texto"
            value={textoDigitado}
            onChange={handleInputChange}
            placeholder="Comece a digitar..."
          />
        </div>

        <div className="resultado-area">
          <p className="resultado-texto">
            <span className="label-resultado">Você está digitando: </span>
            <span className="texto-resultado">
              {textoDigitado || "(nada ainda)"}
            </span>
          </p>

          {/* Informações extras para aprendizado */}
          <div className="info-estado">
            <div className="info-item">
              <strong>Caracteres:</strong> {textoDigitado.length}
            </div>
            <div className="info-item">
              <strong>Palavras:</strong>{" "}
              {textoDigitado.trim() === ""
                ? 0
                : textoDigitado.trim().split(" ").length}
            </div>
          </div>
        </div>

        {/* Botão extra para demonstrar controle total do estado */}
        {textoDigitado && (
          <button className="btn btn-limpar" onClick={limparCampo}>
            Limpar campo
          </button>
        )}
      </div>
    </div>
  );
}

export default FormularioSimples;
