
const product = {
    plainBurger: {
        name: "GAMBURGER",
        price: 10000,
        kcall: 400,
        amount: 0,
        get clacSum() {
            return this.price * this.amount
        },
        get calcKcall() {
            return this.kcall * this.amount
        }
    },
        freshBurger: {
        name: "GAMBURGER FRESH",
        price: 20500,
        kcall: 600,
        amount: 0,
        get clacSum() {
            return this.price * this.amount
        },
        get calcKcall() {
            return this.kcall * this.amount
        }
    },
        freshCombo: {
        name: "FRESH COMBO",
        price: 31900,
        kcall: 800,
        amount: 0,
        get clacSum() {
            return this.price * this.amount
        },
        get calcKcall() {
            return this.kcall * this.amount
        }
    },
}

// console.log(product.plainBurger);

let btns = document.querySelectorAll(".main__product-btn")

// console.log(btn.length);

btns.forEach((btn) => {
    // console.log(btn);
    btn.addEventListener("click", function() {
        // console.log(this.closest(".main__product").getAttribute("id"));

        person(this)
    })
})

function person(el) {
    // console.log(el.closest(".main__product").getAttribute("id"));
    let parent = el.closest(".main__product")
    let parentId = parent.getAttribute("id")
    // console.log(parentId)


    let num = parent.querySelector(".main__product-num")
    let price = parent.querySelector(".main__product-price span")
    let kcall = parent.querySelector(".main__product-kcall span")

    let sym = el.getAttribute("data-symbol")

    let amount = product[parentId].amount;


    if(sym == "+" && amount < 10) {
        amount++
    } else if(sym == "-" && amount >0){
        amount--
    }

    num.textContent = amount

    product[parentId].amount = amount
    price.textContent = product[parentId].clacSum
    kcall.textContent = product[parentId].calcKcall
}

let addCart = document.querySelector(".addCart")
let receipt = document.querySelector(".receipt")
let receiptWindow = document.querySelector(".receipt__window")
let receiptWindowOut = document.querySelector(".receipt__window-out")
let =receiptWindowBtn = document.querySelector(".receipt__window-btn")


addCart.addEventListener("click", function() {
    receipt.style.display = "flex"

    setTimeout(() => {
        receipt.style.opacity = "1"
        receiptWindow.style.top = "10%"
    }, 500)


    let menu = `Your cart:\n\n`
    let totaPrice = 0;
    let totaKcall = 0;

    for (const key in product) {
        if(product[key].amount) {
            menu += `${product[key].name} ${product[key].amount} dona\n`
            totaPrice += product[key].clacSum
            totaKcall += product[key].calcKcall
        }

    }
    receiptWindowOut.textContent = `${menu}\nTotal price: ${totaPrice}\nColories ${totaKcall}`
})

receiptWindowBtn.addEventListener("click", function() {
    location.reload()
})
