export function addTip(total, percent) {
    const result = total + (total * percent) / 100

    return result
}

export function formatCurrency(value) {
    const result = "R$ " + value.toFixed(2).replace(".", ",")

    return result
}

export function splitBill(total, people) {
    const result = total / people

    return result
}

export function getSummary(total, people, percent) {
    const totalWithTip = addTip(total, percent)

    const individualBill = splitBill(totalWithTip, people)

    return {
        total: totalWithTip,
        share: individualBill,
    }
}

export function getBillError(total, people) {
    if (total <= 0) {
        return "Informe o valor da conta"
    }

    if (people < 1) {
        return "Informe pelo menos uma pessoa"
    }

    return ""
}