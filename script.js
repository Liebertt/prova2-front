const API_URL = "app-prova2-ffh7gzfwb4bqgsft.canadacentral-01.azurewebsites.net/api/alunos";

document.getElementById("form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    nome_completo: document.getElementById("nome").value,
    usuario_acesso: document.getElementById("usuario").value,
    email_aluno: document.getElementById("email").value,
    senha: document.getElementById("senha").value,
    observacao: document.getElementById("obs").value,
  };

  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  const saida = await res.json();

  document.getElementById("msg").innerText =
    saida.sucesso ? "Aluno cadastrado!" : JSON.stringify(saida);
});
