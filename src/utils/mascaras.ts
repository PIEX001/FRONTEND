// Máscaras dos campos: a pessoa digita só os números e a pontuação aparece sozinha.

const apenasDigitos = (texto: string) => texto.replace(/\D/g, "");

// DDD + número, sem o 0 de ligação nem o 55 do Brasil na frente.
// Ex.: "032 99999-0000" e "+55 32 99999-0000" viram "32999990000".
export function digitosDoTelefone(texto: string) {
  let numeros = apenasDigitos(texto).replace(/^0+/, ""); // nenhum DDD começa com 0
  if (numeros.length > 11 && numeros.startsWith("55")) numeros = numeros.slice(2);
  return numeros.slice(0, 11);
}

// "32999990000" vira "(32) 99999-0000"; fixo "3232150000" vira "(32) 3215-0000".
export function formatarTelefone(texto: string) {
  const numeros = digitosDoTelefone(texto);
  if (numeros.length <= 2) return numeros.length ? `(${numeros}` : "";
  const ddd = numeros.slice(0, 2);
  const resto = numeros.slice(2);
  // Celular (9 dígitos depois do DDD) separa 5-4; fixo e número pela metade separam 4-4.
  const corte = resto.length === 9 ? 5 : 4;
  if (resto.length <= corte) return `(${ddd}) ${resto}`;
  return `(${ddd}) ${resto.slice(0, corte)}-${resto.slice(corte)}`;
}

// "12345678909" vira "123.456.789-09".
export function formatarCpf(texto: string) {
  const n = apenasDigitos(texto).slice(0, 11);
  let saida = n.slice(0, 3);
  if (n.length > 3) saida += `.${n.slice(3, 6)}`;
  if (n.length > 6) saida += `.${n.slice(6, 9)}`;
  if (n.length > 9) saida += `-${n.slice(9)}`;
  return saida;
}

// "36010000" vira "36010-000".
export function formatarCep(texto: string) {
  const n = apenasDigitos(texto).slice(0, 8);
  return n.length > 5 ? `${n.slice(0, 5)}-${n.slice(5)}` : n;
}
