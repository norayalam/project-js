 var products =JSON.parse(localStorage.getItem("products"))|| []
 var all = document.getElementById("all-products")
 function show() {
    all.innerHTML = ""

    var total = 0
    products.forEach(function(el , index)
{
    all.innerHTML +=`
    <div class = "product">
    <img src = "images/${el.image}">
    <h3>${el.name}</h3>
    <p>price:${el.price}$</p>
    <button onclick="min(${index})">-</button>
    <span>${el.pricecount}</span>
        <button onclick="plus(${index})">+</button>
            <button onclick="del(${index})">Delete</button>
            <p>subtotal:${Number(el.price)*el.pricecount}$</p>
</div>

    `
    total+=Number(el.price)*el.pricecount
}
)
all.innerHTML+=`<h3>Total: ${total}$ </h3>`
 }
 function plus(index) {
    products[index].pricecount++
    save()
 }
 function min(index){
    if(products[index].pricecount>1){
        products[index].pricecount--
    }
    save()
 }
 function del(index) {
    products.splice(index, 1)
    save()
 }
 function save() {
    localStorage.setItem("products" , JSON.stringify(products))
    show()
 }
 show()