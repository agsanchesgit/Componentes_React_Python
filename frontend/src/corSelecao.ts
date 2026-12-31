import type { CSSProperties } from "react";

/**
 * Variáveis CSS das cores da linha selecionada, para o `style` da própria linha (GridField e janela do LookUpField).
 * Sem cor informada devolve undefined: vale a variável do projeto ou, sem ela, a cor padrão do `estilos.css`.
 */
export function fncEstiloDaSelecao(corFundo?: string, corTexto?: string): CSSProperties | undefined {
  if (!corFundo && !corTexto) {
    return undefined;
  }
  const wEstilo: Record<string, string> = {};
  if (corFundo) {
    wEstilo["--cmp-cor-linha-selecionada"] = corFundo;
  }
  if (corTexto) {
    wEstilo["--cmp-cor-linha-selecionada-texto"] = corTexto;
  }
  return wEstilo as CSSProperties;
}
