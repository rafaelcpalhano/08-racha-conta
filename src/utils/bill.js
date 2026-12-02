export default function addTip(total, percent) {
    const result = total + (total * percent) / 100;

//console.log(result)

    return result
}

//addTip(100, 10);