import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { ComponentesProvider } from "../provider";
import { criarApiFalsa, DEFINICAO } from "../testes/apiFalsa";
import { LookupAcaoProvider, type AcaoDaPesquisa, type ObterAcaoDaPesquisa } from "./acaoPesquisa";
import { LookUpField } from "./LookUpField";

afterEach(() => {
  cleanup();
});

function fncAcao(rotulo: string, codigo: number): AcaoDaPesquisa {
  return {
    rotulo,
    renderizar: (contexto) => (
      <div>
        <p>Painel {rotulo}</p>
        <p>Digitado: {contexto.filtros.texto}</p>
        <button type="button" onClick={() => contexto.concluir(codigo)}>
          Gravar
        </button>
        <button type="button" onClick={contexto.voltar}>
          Voltar
        </button>
      </div>
    ),
  };
}

const fncModal = () => screen.getByRole("dialog", { name: "Pesquisar pessoa" });
const fncBotao = (nome: string) => within(fncModal()).getByRole("button", { name: nome });
const fncBotoesDeAcao = () =>
  Array.from(fncModal().querySelectorAll(".cmp-lk-botao-acao"), (botao) => botao.textContent);

async function prcAbrirPesquisa(acao: ObterAcaoDaPesquisa) {
  const wUsuario = userEvent.setup();
  const wOnChange = vi.fn();
  render(
    <ComponentesProvider api={criarApiFalsa()}>
      <LookupAcaoProvider acao={acao}>
        <LookUpField
          definicao={DEFINICAO}
          value={0}
          onChange={wOnChange}
          tituloPesquisa="Pesquisar pessoa"
          tipoRefreshGrid="AUTOMATICA"
          obrigatorio={false}
          mensagemNaoExistencia="Pessoa não existe"
          label="Pessoa"
        />
      </LookupAcaoProvider>
    </ComponentesProvider>,
  );
  await wUsuario.click(screen.getByRole("textbox", { name: "Pessoa" }));
  await wUsuario.keyboard("{F4}");
  return { wUsuario, wOnChange };
}

describe("LookupAcaoProvider", () => {
  it("uma ação sem lista continua valendo: um botão, que abre o painel e conclui no campo", async () => {
    const wAcao = fncAcao("NOVA PESSOA", 1);
    const { wUsuario, wOnChange } = await prcAbrirPesquisa(() => wAcao);
    expect(fncBotoesDeAcao()).toEqual(["NOVA PESSOA"]);

    await wUsuario.click(fncBotao("NOVA PESSOA"));
    within(fncModal()).getByText("Painel NOVA PESSOA");
    await wUsuario.click(fncBotao("Gravar"));

    await waitFor(() => expect(wOnChange).toHaveBeenCalledWith(expect.objectContaining({ codigo: 1 })));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("várias ações: um botão para cada, na ordem, e cada um abre o seu painel", async () => {
    // lista nova a cada chamada, como a aplicação costuma montar
    const { wUsuario, wOnChange } = await prcAbrirPesquisa(() => [fncAcao("NOVA PESSOA", 1), fncAcao("PRÉ-CADASTRO", 2)]);
    expect(fncBotoesDeAcao()).toEqual(["NOVA PESSOA", "PRÉ-CADASTRO"]);
    await wUsuario.type(within(fncModal()).getByLabelText("Pesquisar"), "bru");

    await wUsuario.click(fncBotao("PRÉ-CADASTRO"));
    within(fncModal()).getByText("Painel PRÉ-CADASTRO");
    within(fncModal()).getByText("Digitado: BRU");
    expect(within(fncModal()).queryByText("Painel NOVA PESSOA")).toBeNull();

    await wUsuario.click(fncBotao("Voltar"));
    expect((within(fncModal()).getByLabelText("Pesquisar") as HTMLInputElement).value).toBe("BRU");

    await wUsuario.click(fncBotao("NOVA PESSOA"));
    within(fncModal()).getByText("Painel NOVA PESSOA");
    await wUsuario.keyboard("{Escape}");
    expect(within(fncModal()).queryByText("Painel NOVA PESSOA")).toBeNull();

    await wUsuario.click(fncBotao("PRÉ-CADASTRO"));
    await wUsuario.click(fncBotao("Gravar"));
    await waitFor(() => expect(wOnChange).toHaveBeenCalledWith(expect.objectContaining({ codigo: 2 })));
  });

  it.each([
    ["null", null],
    ["lista vazia", [] as AcaoDaPesquisa[]],
  ])("%s: a pesquisa fica sem botão extra", async (_nome, wRetorno) => {
    await prcAbrirPesquisa(() => wRetorno);
    expect(fncBotoesDeAcao()).toEqual([]);
    expect(fncModal().querySelector(".cmp-lk-acoes")).toBeNull();
  });
});
