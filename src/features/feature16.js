// Funcionalidade 16: Gerador de iniciais.
// Objetivo: Retorna as iniciais de um nome completo.
// Exemplo de entrada: { nome: 'Ada Lovelace Byron' }
// Implemente conforme as regras e critérios do enunciado fornecido pelo professor.

const implemented = true;

// Desenvolva a regra de negócio e valide todos os dados de entrada.
function execute(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("Informe um objeto de entrada válido.");
  }

  const { nome } = input;
  if (typeof nome !== "string" || !nome.trim()) {
    throw new Error("Informe um nome não vazio.");
  }

  const partes = nome.trim().split(/\s+/u);
  const iniciais = partes
    .map((parte) => Array.from(parte)[0].toLocaleUpperCase("pt-BR"))
    .join("");

  return { iniciais };
}

// Mantém o contrato de integração utilizado pela API central.
module.exports = {
  id: 16,
  name: "Gerador de iniciais",
  description: "Retorna as iniciais de um nome completo.",
  implemented,
  execute,
};
