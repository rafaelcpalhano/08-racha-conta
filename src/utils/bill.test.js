import { formatCurrency, splitBill } from "./bill"

describe("Função formatCurrency", () => {

    test("Formata o valor de R$ 10,00", () => {
        expect(formatCurrency(10)).toBe("R$ 10,00")
    })

    test("Formata o valor de R$ 9,50", () => {
        expect(formatCurrency(9.5)).toBe("R$ 9,50")
    })

    test("Formata o valor de R$ 1234,50", () => {
        expect(formatCurrency(1234.5)).toBe("R$ 1234,50")
    })

})

test("divide 100 para 3 pessoas", ()=>{
    expect(splitBill(100, 3)).toBeCloseTo(33.33);
}) 