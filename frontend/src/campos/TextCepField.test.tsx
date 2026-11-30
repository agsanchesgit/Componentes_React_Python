import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { TextCepField } from "./TextCepField";
import { fncCompletarCep, fncMascararCep, fncTextoDoCep } from "./cep";

afterEach(() => {
  cleanup();
});

describe("regras do CEP", () => {
  it("máscara progressiva, só dígitos, até 8", () => {
    expect(fncMascararCep("15")).toBe("15");
    expect(fncMascararCep("151")).toBe("15.1");
    expect(fncMascararCep("151300")).toBe("15.130-0");
    expect(fncMascararCep("15a130-0859999")).toBe("15.130-085");
  });

  it("ao sair não completa com zeros; vazio ou só zeros ficam vazios", () => {
    expect(fncCompletarCep("1513")).toBe("15.13");
    expect(fncCompletarCep("")).toBe("");
    expect(fncCompletarCep("00.000-000")).toBe("");
  });

  it("do número ao texto repõe o zero à esquerda", () => {
    expect(fncTextoDoCep(1310100)).toBe("01.310-100");
    expect(fncTextoDoCep(15130085)).toBe("15.130-085");
    expect(fncTextoDoCep(0)).toBe("");
  });
});

describe("TextCepField", () => {
  it("formata enquanto digita e devolve número ao sair", async () => {
    const wUsuario = userEvent.setup();
    const wOnChange = vi.fn();
    render(<TextCepField label="CEP" value={0} onChange={wOnChange} />);
    const wCampo = screen.getByLabelText("CEP") as HTMLInputElement;

    await wUsuario.type(wCampo, "01310100");
    expect(wCampo.value).toBe("01.310-100");
    expect(wOnChange).not.toHaveBeenCalled();

    await wUsuario.tab();
    expect(wOnChange).toHaveBeenLastCalledWith({ valor: 1310100, vazio: false, valido: true, obrigatorioPendente: false });
    expect(wCampo.value).toBe("01.310-100");
  });

  it("mostra o valor que veio de fora", () => {
    render(<TextCepField label="CEP" value={1310100} onChange={vi.fn()} />);
    expect((screen.getByLabelText("CEP") as HTMLInputElement).value).toBe("01.310-100");
  });

  it("CEP incompleto bloqueia a saída, mostra a mensagem e devolve o foco", async () => {
    const wUsuario = userEvent.setup();
    const wOnChange = vi.fn();
    render(<TextCepField label="CEP" value={0} onChange={wOnChange} />);
    const wCampo = screen.getByLabelText("CEP");

    await wUsuario.type(wCampo, "1513");
    await wUsuario.tab();
    expect(screen.getByRole("alert").textContent).toBe("CEP incompleto (8 dígitos)");
    expect(wOnChange).toHaveBeenLastCalledWith(expect.objectContaining({ valido: false, vazio: true, valor: 0 }));
    await waitFor(() => expect(document.activeElement).toBe(wCampo));
  });

  it("vazio nunca bloqueia; obrigatório só marca pendente", async () => {
    const wUsuario = userEvent.setup();
    const wOnChange = vi.fn();
    render(<TextCepField label="CEP" value={15130085} obrigatorio onChange={wOnChange} />);
    await wUsuario.clear(screen.getByLabelText(/CEP/));
    await wUsuario.tab();
    expect(wOnChange).toHaveBeenLastCalledWith({ valor: 0, vazio: true, valido: true, obrigatorioPendente: true });
    expect(screen.queryByRole("alert")).toBeNull();
  });
});
