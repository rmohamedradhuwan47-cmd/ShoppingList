const shopping = document.getElementById("shopForm");
const itemName = document.getElementById("itemName");
const itemQty = document.getElementById("itemQty");
const itemPrice = document.getElementById("itemPrice");
const category = document.getElementById("itemCategory");
const addBtn = document.getElementById("addBtn");
const tablebody = document.getElementById("listBody");
const errorMsg = document.getElementById("errorMsg");
const totalproduct = document.getElementById("totalItems");
const count = document.getElementById("boughtCount");
const total = document.getElementById("totalCost");
const search = document.getElementById("search");


console.log(shopping);
console.log(itemName);
console.log(itemQty);
console.log(itemPrice);
console.log(category);
console.log(addBtn);
console.log(errorMsg);


let products = JSON.parse(localStorage.getItem("Product"))||[];
render(products);
shopping.reset();
shopping.addEventListener("submit",function(e){
    e.preventDefault();
    errorMsg.textContent="";

    const productName = itemName.value.trim();
    console.log(productName);

    const productQty = Number(itemQty.value.trim());
    console.log(productQty);

    const productPrice = Number(itemPrice.value.trim());
    console.log(productPrice);

    const productCate = category.value.trim();
    console.log(productCate);

    if(productName ==="")
    {
        errorMsg.textContent="Write the Product Name";
        return;
    }
    if(!Number.isInteger(productPrice)||productPrice<1){
        errorMsg.textContent="Amount is Invalid";
        return;
    }    
    if(Number.isNaN(productQty) || productQty<0){
        errorMsg.textContent="Invalid Qty"
        return;
    }
    errorMsg.textContent="";


    
    

    const match = products.some(function(name){
        return name.productName.toLowerCase() === productName.toLowerCase();
    });

    if(match){
        errorMsg.textContent="The Item Is Already There";
        return;
    }
    const Product ={
        id : Date.now(),
        productName : productName,
        productQty : productQty,
        productPrice : productPrice,
        productCate : productCate,
        bought : false
    };
    products.push(Product);
    console.log(Product);

    localStorage.setItem("Product",JSON.stringify(products));
    render(products);
    shopping.reset();

});

function render(itemShow){
    tablebody.innerHTML="";

    itemShow.forEach(Product=>{
        const row = document.createElement("tr");
        row.innerHTML=`
        <td><input type="checkbox" class="boughtbox" data-id="${Product.id}" ${Product.bought ? "checked" : ""}></td>
        <td>${Product.productName}</td>
        <td>${Product.productQty}</td>
        <td>₹${Product.productPrice}</td>
        <td>₹${Product.productQty * Product.productPrice}</td>
        <td>${Product.productCate}</td>
        <td><button class="deletebtn" data-id="${Product.id}"> Delete </button></td>
        `;
        tablebody.appendChild(row);
        
    });

    for(let i=0; i<products.length;i++){
        totalproduct.textContent=products.length;
    }
    const goodsbought = products.filter(function(goods){
        return goods.bought === true;
    });
    count.textContent=goodsbought.length;

    let worth = 0;
    for(let i = 0; i<products.length; i++){
        worth = worth + products[i].productQty * products[i].productPrice;
    }
    total.textContent="₹" + worth.toFixed(2);
}
tablebody.addEventListener("click" , function(e){
    if(e.target.classList.contains("boughtbox")){
        const clickedid = Number(e.target.dataset.id);
        console.log(clickedid);

        const marked = products.find(function(match){
            return match.id === clickedid;
        });
        marked.bought = !marked.bought;

        localStorage.setItem("Product" , JSON.stringify(products));
        render(products);
        console.log(marked);
        console.log(marked.bought)
    }

});
tablebody.addEventListener("click" , function(e){
    if(e.target.classList.contains("deletebtn")){
        const deleted = Number(e.target.dataset.id);
        console.log(deleted);

        products = products.filter(function(takeout){
            return takeout.id !== deleted;
        });
        localStorage.setItem("Product" , JSON.stringify(products));
        render(products);
    }
});

search.addEventListener("input",function(){
    const find = search.value.trim().toLowerCase();
    const result = products.filter(function(typed){
        return typed.productName.toLowerCase().includes(find)
    });
    render(result);
});

render(products);