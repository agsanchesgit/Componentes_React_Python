import { createContext, useContext, type ReactNode } from "react";

import type { LookupCriteriosEnvio, LookupDefinicao } from "./lookup.types";

/** O que o painel da ação recebe. */
export interface ContextoAcaoPesquisa {
  /** O que está digitado nos filtros da pesquisa. */
  filtros: LookupCriteriosEnvio;
  /** Fecha a pesquisa e seleciona este código no campo. */
  concluir: (codigo: string | number) => void;
  /** Volta para a pesquisa, como estava. */
  voltar: () => void;
  /** O que o Esc (ou o clique no fundo) faz enquanto o painel está aberto. Sem isto, volta para a pesquisa. */
  definirAoFechar: (aoFechar: (() => void) | null) => void;
}

/** Botão extra no rodapé da pesquisa, que troca a pesquisa por um painel da aplicação (ex.: pré-cadastro). */
export interface AcaoDaPesquisa {
  rotulo: string;
  /** Não use `<form>`: o envio subiria, pela árvore do React, até um formulário em volta do campo. */
  renderizar: (contexto: ContextoAcaoPesquisa) => ReactNode;
}

export type ObterAcaoDaPesquisa = (definicao: LookupDefinicao) => AcaoDaPesquisa | null;

const Contexto = createContext<ObterAcaoDaPesquisa | null>(null);

/** Vale para todos os `LookUpField` abaixo dele; `acao` decide, pela definição, quais ganham o botão. */
export function LookupAcaoProvider({ acao, children }: { acao: ObterAcaoDaPesquisa; children?: ReactNode }) {
  return <Contexto.Provider value={acao}>{children}</Contexto.Provider>;
}

export function useAcaoDaPesquisa(definicao: LookupDefinicao): AcaoDaPesquisa | null {
  return useContext(Contexto)?.(definicao) ?? null;
}
