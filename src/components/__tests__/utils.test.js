import { nomeEscolaFormatar } from "../utils";

describe("nomeEscolaFormatar", () => {
  it("exibe apenas um nome quando nomesc e nomescofi são iguais", () => {
    expect(
      nomeEscolaFormatar({
        tipoesc: "EMEF",
        nomesc: "JOAO XXIII",
        nomescofi: "JOAO XXIII"
      })
    ).toBe("EMEF JOAO XXIII");
  });

  it("exibe os dois nomes quando nomesc e nomescofi são diferentes", () => {
    expect(
      nomeEscolaFormatar({
        tipoesc: "CEI INDIR",
        nomesc: "JOAO XXII PAPA",
        nomescofi: "JOAO XXIII, PAPA"
      })
    ).toBe("CEI JOAO XXII PAPA - CEI JOAO XXIII, PAPA");
  });

  it("usa o nome oficial quando nomesc é 'NOME DE EXIBICAO NAO DEFINIDO'", () => {
    expect(
      nomeEscolaFormatar({
        tipoesc: "CR.P.CONV",
        nomesc: "NOME DE EXIBICAO NAO DEFINIDO",
        nomescofi: "JOAO XXIII"
      })
    ).toBe("CEI JOAO XXIII");
  });

  it("ignora espaços e caixa ao identificar o nome não definido", () => {
    expect(
      nomeEscolaFormatar({
        tipoesc: "CR.P.CONV",
        nomesc: "  nome de exibicao nao definido ",
        nomescofi: "JOAO XXIII"
      })
    ).toBe("CEI JOAO XXIII");
  });

  it("usa o nome oficial quando nomesc está vazio ou nulo", () => {
    expect(
      nomeEscolaFormatar({ tipoesc: "EMEI", nomesc: "", nomescofi: "MARIA" })
    ).toBe("EMEI MARIA");
    expect(
      nomeEscolaFormatar({ tipoesc: "EMEI", nomesc: null, nomescofi: "MARIA" })
    ).toBe("EMEI MARIA");
  });

  it("mantém nomesc quando não há nome oficial", () => {
    expect(
      nomeEscolaFormatar({
        tipoesc: "CR.P.CONV",
        nomesc: "NOME DE EXIBICAO NAO DEFINIDO",
        nomescofi: null
      })
    ).toBe("CEI NOME DE EXIBICAO NAO DEFINIDO");
  });
});
