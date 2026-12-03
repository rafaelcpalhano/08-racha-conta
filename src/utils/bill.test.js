import { addTip, formatCurrency, getSumary, splitBill } from "./bill"

describe("Função addTip", () => {
  test("soma 10% de gorjeta em uma conta de 100 reais", () => {
    expect(addTip(100, 10)).toBe(110);
  });

  test("soma 15% de gorjeta em uma conta de 80 reais", () => {
    expect(addTip(80, 15)).toBe(92);
  });
});

describe("Função formatCurrency", () => {
  test("Testa a função do formatCurrency no valor exato de R$ 10", () => {
    expect(formatCurrency(10)).toBe("R$ 10,00");
  });

  test("Testa a função do formatCurrency no valor exato de R$ 9,50", () => {
    expect(formatCurrency(9.5)).toBe("R$ 9,50");
  });

  test("Testa a função do formatCurrency no valor exato de R$ 1234,50", () => {
    expect(formatCurrency(1234.5)).toBe("R$ 1234,50");
  });
});

test("divide 100 para 3 pessoas", () => {
  expect(splitBill(100, 3)).toBeCloseTo(33.33);
});

test("monta o resumo de 2000 reais para 4 pessoas com 10% de gorjeta", () => {
    expect(getSumary(2000, 4, 10)).toEqual({ total: 2200, share: 550 })
})