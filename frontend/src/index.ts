// API pública: quem consome importa somente daqui ("@componentes/react").
import "./estilos.css";

export { ComponentesProvider, useComponentesApi, useComponentesCaminhoLookup } from "./provider";
export type { ComponentesProviderProps } from "./provider";
export type { ApiHttp, OpcoesRequisicao, RespostaHttp } from "./tipos";
export { FNC_FORMATA, MIN_DATE } from "./formata/formata";

export { DataField } from "./campos/DataField";
export { DataHoraField } from "./campos/DataHoraField";
export { CpfField } from "./campos/CpfField";
export { CnpjField } from "./campos/CnpjField";
export { MmAaaaField } from "./campos/MmAaaaField";
export { ComboField } from "./campos/ComboField";
export { TextNumericoField } from "./campos/TextNumericoField";
export { TextEmailField } from "./campos/TextEmailField";
export { TextCepField } from "./campos/TextCepField";
export type {
  CampoBaseProps,
  CampoEnabled,
  CampoResultado,
  CnpjFieldProps,
  ComboFieldProps,
  ComboResultado,
  CompetenciaResultado,
  CpfFieldProps,
  DataFieldProps,
  DataHoraFieldProps,
  MmAaaaFieldProps,
  TextCepFieldProps,
  TextEmailFieldProps,
  TextNumericoFieldProps,
} from "./campos/campos.types";

export { GridField } from "./grid/GridField";
export { GRID_MAX_LINHAS } from "./grid/grid";
export type { GridAcao, GridColuna, GridFieldProps, GridLinha, GridOrdem, GridTipo } from "./grid/grid.types";

export { LookUpField } from "./lookup/LookUpField";
export { LookupAcaoProvider } from "./lookup/acaoPesquisa";
export type { AcaoDaPesquisa, ContextoAcaoPesquisa, ObterAcaoDaPesquisa } from "./lookup/acaoPesquisa";
export type {
  LookUpFieldProps,
  LookUpResultado,
  LookupBanco,
  LookupBase,
  LookupCodigo,
  LookupColunaGrid,
  LookupCriteriosEnvio,
  LookupDefinicao,
  LookupEnabled,
  LookupLinha,
  LookupMascaraGrid,
  LookupOperador,
  LookupTipoConsulta,
  LookupTipoRefreshGrid,
  LookupTipoValor,
} from "./lookup/lookup.types";

export { Carregando } from "./carregamento/Carregando";
export type { CarregandoProps } from "./carregamento/Carregando";
