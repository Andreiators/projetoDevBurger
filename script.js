const list = document.querySelector('ul')
let myli = ''

menuOptions.forEach((products) => {
    myli += `
    <li>
        <img src=${products.src}>
        <p>${products.name}</p>
        <p class="item-price">R$ ${products.price},00</p>
   </li>
    `
    
})
list.innerHTML = myli
console.log(myli)