//variables
const products = document.querySelector("#printer"),
    shoppingCardContent = document.querySelector("#cart-content tbody"),
    clearCardBtn = document.querySelector("#clear-cart")

//eventListeners
eventListeners()
function eventListeners() {
    products.addEventListener("click", buyProduct)
    //remove product from card
    shoppingCardContent.addEventListener("click", removeProduct)
    //remove All courses from Dom
    clearCardBtn.addEventListener("click", clearCard)
    //show courses from storage when loaded
    document.addEventListener("DOMContentLoaded", showCoursesOnLoad)
}


//functions
//add the product to the cart
function buyProduct(e) {
    e.preventDefault();
    console.log(e.target.classList.contains("add-to-cart"));
    //use delegation for access to the product that is selected
    if (e.target.classList.contains("add-to-cart")) {
        //access to the card div with parent Element
        // console.log(e.target.parentElement.parentElement.parentElement);
        const product = e.target.closest(".product-box");
        //read values
        getProductInfo(product)
    }

}
//getting the productInfo that is selected by user
function getProductInfo(product) {
    // console.log(product);
    //get access to product info
    const productInfo = {
        image: product.querySelector("img").src,
        title: product.querySelector("h5").textContent,
        price: product.querySelector(".price").textContent,
        id: product.querySelector(".add-to-cart").getAttribute("data-id")
    }
    addToCard(productInfo);
    //console.log(productInfo);
    //adding product to the shopping card
}
//adding product to the shopping card
function addToCard(pInfo) {
    // console.log(pInfo);
    //create <li> tag
    let row = document.createElement("tr");
    //Build Html template
    row.innerHTML = `
    <tr>
<td>
<img src="${pInfo.image}" width="80px">
</td>
<td style="font-size:10px">${pInfo.title} </td>
<td style="font-size:10px">${pInfo.price}</td>
<td>
<a class="remove" href="#" data-id="${pInfo.id}">X</a>
</td>
</tr>
`
    shoppingCardContent.appendChild(row);
    //console.log(row);
    //console.log(shoppingCardContent);
    saveToStorage(pInfo)
}
//add to local storage
function saveToStorage(product) {
    // get array of courses from storage
    let products = getFromStorage()
    //add the new product to the array of products
    products.push(product)
    localStorage.setItem("products", JSON.stringify(products));
}
//get content from storage 
function getFromStorage() {
    let products;
    //if products  exist beforehand
    if (localStorage.getItem("products")) {
        products = JSON.parse(localStorage.getItem("products"))
    } else {
        products = []
    }
    return products
}

//remove product from Dom
function removeProduct(e) {
    let product, productId;
    if (e.target.classList.contains("remove")) {
        // console.log("yes");
        //console.log(e.target.parentElement.parentElement.remove());
        e.target.parentElement.parentElement.remove();
        console.log(e.target.parentElement.parentElement)
        product = e.target.parentElement.parentElement
        productId = product.querySelector("a").getAttribute("data-id")
    }
    console.log(productId)
    //remove product from ls
    removeProductLs(productId)
}
//remove course from ls
function removeProductLs(id) {
    let productLs = getFromStorage()
    productLs.forEach(function (product, index) {
        if (product.id === id) {
            productLs.splice(index, 1)
        }
    });
    localStorage.setItem("products", JSON.stringify(productLs))

}

//remove all courses from Dom
function clearCard(e) {
    // shoppingCardContent.innerHTML = "";
    while (shoppingCardContent.firstChild) {
        shoppingCardContent.firstChild.remove();
    }
    clearCardLs()
}
//Clear all products from Ls
function clearCardLs() {
    localStorage.removeItem("products");
}
//show courses when document loaded and add courses into the card
function showCoursesOnLoad() {
    let productsLs = getFromStorage();
    //console.log(productsLs)

    //add products into the card
    productsLs.forEach(function (pInfo) {
        let row = document.createElement("tr");
        //Build Html template
        row.innerHTML = `
    <td>
        <img src="${pInfo.image}" width="80px">
    </td>
    <td style="font-size:10px">${pInfo.title}</td>
    <td style="font-size:10px">${pInfo.price}</td>
    <td>
        <a class="remove" href="#" data-id="${pInfo.id}">X</a>
    </td>
`;
        shoppingCardContent.appendChild(row);
    });

}