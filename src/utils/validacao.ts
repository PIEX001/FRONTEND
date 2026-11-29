// Conferências de formulário feitas antes de mandar para a API.
import { digitosDoTelefone } from "./mascaras";

export function apenasDigitos(texto: string) {
  return texto.replace(/\D/g, "");
}

// CPF com os dois dígitos verificadores certos.
export function cpfValido(cpf: string) {
  const numeros = apenasDigitos(cpf);
  if (numeros.length !== 11 || /^(\d)\1{10}$/.test(numeros)) return false;
  for (let tamanho = 9; tamanho <= 10; tamanho++) {
    let soma = 0;
    for (let i = 0; i < tamanho; i++) soma += Number(numeros[i]) * (tamanho + 1 - i);
    const digito = ((soma * 10) % 11) % 10;
    if (digito !== Number(numeros[tamanho])) return false;
  }
  return true;
}

export function cepValido(cep: string) {
  return apenasDigitos(cep).length === 8;
}

// Telefone com DDD: 10 ou 11 dígitos (o 0 e o 55 da frente não contam).
export function telefoneValido(telefone: string) {
  const numeros = digitosDoTelefone(telefone);
  return numeros.length >= 10 && numeros.length <= 11;
}

// Mensagem do problema no telefone, ou "" se está certo.
export function problemaNoTelefone(telefone: string) {
  if (telefoneValido(telefone)) return "";
  const tamanho = digitosDoTelefone(telefone).length;
  if (tamanho === 8 || tamanho === 9) return "Faltou o DDD no telefone. Coloque o 32 (ou o DDD da pessoa) antes do número.";
  return "O telefone está incompleto. Digite o DDD e o número.";
}

// Nome e sobrenome, como a API exige.
export function separarNome(nomeCompleto: string): { nome: string; sobrenome: string } | null {
  const partes = nomeCompleto.trim().split(/\s+/);
  if (partes.length < 2) return null;
  return { nome: partes[0], sobrenome: partes.slice(1).join(" ") };
}
