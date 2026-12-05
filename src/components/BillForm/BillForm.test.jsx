import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

import BillForm from "."

test("mostra os campos do valor da conta e das pessoas", () => {
    render(<BillForm />)

    expect(screen.getByLabelText("Valor da conta")).toBeInTheDocument()
    expect(screen.getByLabelText("Pessoas")).toBeInTheDocument()
})

test("divide a conta digitada entre duas pessoas", async () => {
    render(<BillForm />)

    await userEvent.type(screen.getByLabelText("Valor da conta"), "200")

    expect(screen.getByText("R$ 110,00")).toBeInTheDocument();
})

test("avisa quando não tem ninguém para dividir", async () => {
    render(<BillForm />)

    await userEvent.type(screen.getByLabelText("Valor da conta"), "90");

    await userEvent.clear(screen.getByLabelText("Pessoas"));

    await userEvent.type(screen.getByLabelText("Pessoas"), "0");

    expect(screen.getByRole("alert")).toHaveTextContent(
    "Informe pelo menos uma pessoa"
)
})

test("com tudo certo, nenhum aviso aparece", async () => {
    render(<BillForm />);

    await userEvent.type(screen.getByLabelText("Valor da conta"), "400");

    expect(screen.queryByRole("alert")).not.toBeInTheDocument()
})


test("sem gorjeta, o total é o valor da conta", async () => {
    render(<BillForm />);

    await userEvent.type(screen.getByLabelText("Valor da conta"), "500")
    await userEvent.click(screen.getByRole("button", { name: "0%" }));

    expect(screen.getByText("R$ 500,00")).toBeInTheDocument();
})

test("o total é o valor da conta adicionado em 10%", async () => {
    render(<BillForm />);

    await userEvent.type(screen.getByLabelText("Valor da conta"), "500")
    await userEvent.click(screen.getByRole("button", { name: "10%" }));

    expect(screen.getByText("R$ 550,00")).toBeInTheDocument();
})

test("o total é o valor da conta adicionado em 15%", async () => {
    render(<BillForm />);

    await userEvent.type(screen.getByLabelText("Valor da conta"), "500")
    await userEvent.click(screen.getByRole("button", { name: "15%" }));

    expect(screen.getByText("R$ 575,00")).toBeInTheDocument();
})