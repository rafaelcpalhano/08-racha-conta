export function addTip(total, percent) {
    const result = total + (total * percent) / 100

    return result
}

export function formatCurrency(value) {
    const result = "R$ " + value.toFixed(2).replace(".", ",")

  //  console.log(result)

    return result
}

//formatCurrency(99)

export function splitBill(total, people) {
    const result = total / people;

    return result;
}