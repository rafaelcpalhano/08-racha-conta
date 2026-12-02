import addTip from "./bill"

describe("Função addTip", () => {

    test("soma 10% de gorjeta em uma conta de 100 reais", () => {
        expect(addTip(100, 10)).toBe(110)
    })

    test("soma 15% de gorjeta em uma conta de 80 reais", () => {
        expect(addTip(80, 15)).toBe(92)
    })

})