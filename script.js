function accept() {

    const name = document.getElementById("name")
    const eat = document.getElementById("eat")
    const number = document.getElementById("number")
    const drink = document.getElementById("drink")
    const nmbr = document.getElementById("nmbr")
    const output = document.getElementById("output")

    const foodPrice = Number(eat.value)
    const foodCount = Number(number.value) || 0

    const drinkPrice = Number(drink.value)
    const drinkCount = Number(nmbr.value) || 0

    const foodTotal = foodPrice * foodCount
    const drinkTotal = drinkPrice * drinkCount
    const total = foodTotal + drinkTotal


    output.innerHTML = `
            ====== ÇEK ======<br>
            Müştəri: ${name.value} <br>
            -------------------<br>
            Yemək: ${foodCount} x ${foodPrice} AZN = ${foodTotal} AZN<br>
            İçki: ${drinkCount} x ${drinkPrice} AZN = ${drinkTotal} AZN<br>
            -------------------<br>
            YEKUN: ${total} AZN
            `
}