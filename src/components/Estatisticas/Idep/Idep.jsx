import React, { Component } from "react";
import IdepAvaliacaoDaEscola from "./IdepAvaliacaoDaEscola";
import IdepCalculo from "./IdepCalculo";
import IdepMetas from "./IdepMetas";
import { dadosIdep } from "../../../services/idep";
import { formatarDados } from "./helper";
export default class Idep extends Component {
  constructor(props) {
    super(props);
    this.state = {
      codesc: this.props.codesc,
      referencia: "",
      ano_inicial: "",
      ano_final: "",
      msg: ""
    };
  }

  componentWillMount() {
    this.setState({
      referencia: new Date(
        new Date().setDate(new Date().getDate() - 1)
      ).toLocaleDateString()
    });

    dadosIdep(this.state.codesc).then(retorno => {
      const { ano_inicial, ano_final } = retorno.result;
      this.setState({ ano_inicial, ano_final });

      if (!ano_inicial && !ano_final) {
        this.setState({ msg: "Nenhum índice encontrado." });
      }
    });
  }

  render() {
    return (
      <div>
        <div className="mt-5 mb-5 container-geral-idep">
          <div className="estatisticas-cabecalho mb-5">
            <h1 className="border-bottom font-weight-light">IDEP</h1>
            <div className="referencia mt-1 mb-5">
              Data de referência: {this.props.dataReferencia}
            </div>
          </div>

          {this.state.msg !== "" ? (
            <p className="fonte-14">
              <strong>{this.state.msg}</strong>
            </p>
          ) : null}

          {this.state.ano_inicial && this.state.ano_final ? (
            <IdepAvaliacaoDaEscola
              anoInicial={formatarDados(this.state.ano_inicial)}
              anoFinal={formatarDados(this.state.ano_final)}
            />
          ) : null}

          {this.state.ano_inicial && this.state.ano_final ? (
            <IdepCalculo
              anoInicial={this.state.ano_inicial}
              anoFinal={this.state.ano_final}
            />
          ) : null}

          {this.state.ano_inicial && this.state.ano_final ? (
            <IdepMetas
              anoInicial={this.state.ano_inicial}
              anoFinal={this.state.ano_final}
            />
          ) : null}
        </div>
      </div>
    );
  }
}
