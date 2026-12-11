let API_EOL = "REPLACE_API_EOL";
if (process.env.REACT_APP_NODE_ENV === "local") {
  API_EOL = process.env.REACT_APP_API_EOL;
}

const SEM_DADOS = { result: {} };

// Remove o token salvo por versões anteriores, que faziam login no front.
try {
  localStorage.removeItem("auth-token");
} catch (e) {
  // localStorage indisponível: nada a limpar.
}

// A API do Escola Aberta faz a ponte com a API do IDEP (/idep/{codesc}) e guarda
// as credenciais no servidor: o front não autentica nem recebe token.
// Em caso de falha, devolve SEM_DADOS e a aba IDEP fica oculta, sem quebrar as
// demais abas.
export async function dadosIdep(codesc = null) {
  if (!codesc) {
    return SEM_DADOS;
  }
  try {
    const resposta = await fetch(`${API_EOL}/idep/${codesc}`, {
      method: "GET",
      headers: { Accept: "application/json" }
    });
    if (!resposta.ok) {
      return SEM_DADOS;
    }
    const dados = await resposta.json();
    return dados && dados.result ? dados : SEM_DADOS;
  } catch (e) {
    return SEM_DADOS;
  }
}
