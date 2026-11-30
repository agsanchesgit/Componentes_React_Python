// CEP: formatação `99.999-999`. Lógica pura, sem DOM.

import { fncAplicarPadrao, fncSomenteDigitos } from "./documentos";

export const PADRAO_CEP = "XX.XXX-XXX";

/** Digitação do CEP: só dígitos, até 8, com a máscara progressiva. */
export function fncMascararCep(wDigitado: string): string {
  return fncAplicarPadrao(fncSomenteDigitos(wDigitado).slice(0, 8), PADRAO_CEP);
}

/**
 * Ao sair do campo: vazio ou só zeros → "". Diferente do CPF, não completa com zeros: um CEP digitado pela metade é erro,
 * não um número menor.
 */
export function fncCompletarCep(wTexto: string): string {
  const wDigitos = fncSomenteDigitos(wTexto);
  return /^0*$/.test(wDigitos) ? "" : fncMascararCep(wDigitos);
}

/** Texto do valor numérico guardado, repondo o zero à esquerda (`1310100` → `01.310-100`). Zero ou menos → "". */
export function fncTextoDoCep(wCep: number): string {
  return wCep > 0 ? fncMascararCep(String(wCep).padStart(8, "0")) : "";
}
