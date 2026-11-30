import { useRef } from "react";

import { CampoEntrada, type ResolucaoCampo } from "./CampoEntrada";
import type { TextCepFieldProps } from "./campos.types";
import { fncCompletarCep, fncMascararCep, fncTextoDoCep } from "./cep";
import { fncSomenteDigitos } from "./documentos";

/**
 * Campo de CEP: digita-se só números e a máscara `99.999-999` aparece enquanto digita. Devolve **número** sem máscara, para
 * guardar em coluna numérica (`01.310-100` → `1310100`); vazio = 0. O zero à esquerda é reposto só na tela. Ao sair, CEP com
 * menos de 8 dígitos fica vermelho e não deixa sair. Vazio nunca bloqueia.
 */
export function TextCepField({
  value,
  onChange,
  label,
  obrigatorio = false,
  enabled = "ENABLE",
  larguraCampo,
  placeholder = "00.000-000",
  id,
  className,
}: TextCepFieldProps) {
  const wInputRef = useRef<HTMLInputElement>(null);

  function prcAoResolver(resolucao: ResolucaoCampo): void {
    const wNumero = resolucao.vazio ? 0 : Number(fncSomenteDigitos(resolucao.texto));
    onChange({
      valor: wNumero,
      vazio: wNumero === 0,
      valido: resolucao.valido,
      obrigatorioPendente: obrigatorio && wNumero === 0,
    });
  }

  return (
    <CampoEntrada
      id={id}
      label={label}
      obrigatorio={obrigatorio}
      enabled={enabled}
      className={className}
      placeholder={placeholder}
      inputRef={wInputRef}
      valorTexto={fncTextoDoCep(value)}
      larguraCh={larguraCampo ?? 10}
      mascarar={fncMascararCep}
      completar={fncCompletarCep}
      validar={(wTexto) => (fncSomenteDigitos(wTexto).length === 8 ? null : "CEP incompleto (8 dígitos)")}
      onResolver={prcAoResolver}
      inputMode="numeric"
    />
  );
}
