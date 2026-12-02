import addTip from "./bill"

test("soma 10% de gorjeta em uma conta de 100 reais", (() => {
    expect(addTip(100, 10)).toBe(110)
}))