var links1 = document.getElementById('links-1')
var links2 = document.getElementById('links-2')
var hname = document.querySelector('#links-2 h2')
var logout = document.getElementById('log-out')
var btn = document.querySelectorAll(".add-to-cart")
var itemdiv = document.getElementById("cart-items")
var count = document.getElementById("count")
var carticon = document.getElementById("cart-icon")
var cart = document.getElementById("cart")
if(localStorage.getItem('fna')){
    links1.style.display= 'none'
    links2.style.display= 'block'
    // hname.innerHTML = localStorage.getItem('fna')
}
logout.addEventListener('click' , out)
function out () {
    localStorage.clear()
    setTimeout(() => {
        location = 'signup.html'
    },1000)
}

// data = [
// {
//     id: 200,
//     Text:"mmm",

//     image:"OIP w15.webp"
// },


// ]
var products = JSON.parse(localStorage.getItem("products"))||[]
if(products.length>0){
    itemdiv.innerHTML=""

    products.map((el) => {
        itemdiv.innerHTML += `<p>${el.name} </p>`
    })
}
function add(e) {
   
    var x = e.target
    var item = {
        id : x.getAttribute("data-id") ,
        name : x.getAttribute("data-name") ,
        price : x.getAttribute("data-price") ,
        image : x.getAttribute("data-img") ,
        pricecount : 1
    }
    products = [...products , item]
    itemdiv.innerHTML = ""
    products.map((el) =>{
        itemdiv.innerHTML += `<p> ${el.name} </p>`
    })

localStorage.setItem(
    "products" , JSON.stringify(products)
)
count.style.display = "inline-block"
count.innerHTML = products.length
}
btn.forEach((btn) =>{btn.addEventListener("click" , add)})
function open() {
    if(cart.style.display ="none"){
        cart.style.display = "block"
    }else{
        cart.style.display = "none"
    }
}
carticon.addEventListener("click" , open)