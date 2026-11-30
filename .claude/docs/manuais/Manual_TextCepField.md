# Manual: TextCepField

Campo de CEP (`99.999-999`) com valor **numérico**. Comportamento comum: ver `Manual_CamposComuns.md`. Existe desde a versão **0.0.3**.

## Assinatura

```tsx
<TextCepField
  label="CEP"
  value={cep}                       // number; vazio = 0
  onChange={(r) => setCep(r.valor)} // CampoResultado<number>
/>
```

| Prop | Tipo | Observação |
|---|---|---|
| `value` | `number` | CEP sem máscara (`1310100` = `01.310-100`). Vazio = `0` |
| `onChange` | `(r: CampoResultado<number>) => void` | `valor` numérico; vazio = `0` |
| demais | — | `CampoBaseProps`. Largura padrão **10**; placeholder `00.000-000` |

## Regras (todas ficam no componente)

- Digitação: só números, até 8, com a máscara aparecendo enquanto digita.
- O zero à esquerda é **só de exibição**: guarde o número no banco (coluna numérica). Onde um contrato externo pedir texto com 8 posições (XML, API de terceiros), complete: `String(cep).padStart(8, "0")`.
- Ao sair: com menos de 8 dígitos mostra `CEP incompleto (8 dígitos)`, campo vermelho, foco volta. **Não** completa com zeros. Vazio nunca bloqueia; `00.000-000` vale como vazio.
- Não consulta endereço: a busca pelo CEP, se houver, é do projeto (no `onChange`).
- `onChange` dispara ao sair do campo ou ao esvaziá-lo.

## Armadilhas

1. Dado antigo com menos de 8 dígitos como texto (`"0131"`) vira número e é mostrado com zeros à esquerda: confira a origem antes de converter.
2. Com o CEP inválido, `valido` é `false` e `valor` vem `0`: não grave.
3. Enter move o foco (não envia o formulário), como nos demais campos.
