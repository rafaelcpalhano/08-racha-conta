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

export function getSumary(total, people, percent) {
    const totalWithTip = addTip(total, percent)

    const individualBill = splitBill(totalWithTip, people)

    return {
        total: totalWithTip,
        share: individualBill,
    };

    // console.log(totalWithTip, individualBill);
    
}

// getSumary(2000, 4, 10)