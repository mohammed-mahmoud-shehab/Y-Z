let products = JSON.parse(localStorage.getItem('products')) || [];

document.getElementById("addProduct").addEventListener("click", () => {
    const name = document.getElementById("productName").value;
    const price = document.getElementById("productPrice").value;
    const imageFile = document.getElementById("productImage").files[0];

    if (name && price && imageFile) {
        const reader = new FileReader();
        reader.onload = (e) => {
            products.push({ name, price, image: e.target.result });
            localStorage.setItem('products', JSON.stringify(products));
            renderProducts();
            document.getElementById("productName").value = "";
            document.getElementById("productPrice").value = "";
            document.getElementById("productImage").value = "";
        };
        reader.readAsDataURL(imageFile);
    }
});

function renderProducts() {
    const list = document.getElementById("productList");
    list.innerHTML = "";

    products.forEach((product, index) => {
        const div = document.createElement("div");
        div.className = "product";
        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="name">${product.name}</div>
            <div class="price">${product.price} جنيه</div>
            <button class="shoo"  onclick="deleteProduct(${index})">حذف</button>
            
            
                        <i>
                           <a href="https:/wa.me/+0201069839083">
                               <?xml version="1.0" encoding="UTF-8"?><svg width="29px" height="29px" stroke-width="2.2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" color="white"><path d="M16 5h6m0 0l-3-3m3 3l-3 3M18.118 14.702L14 15.5c-2.782-1.396-4.5-3-5.5-5.5l.77-4.13L7.815 2H4.064c-1.128 0-2.016.932-1.847 2.047.42 2.783 1.66 7.83 5.283 11.453 3.805 3.805 9.286 5.456 12.302 6.113 1.165.253 2.198-.655 2.198-1.848v-3.584l-3.882-1.479z" stroke="#000000" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                           </a>
                       </i>
               
                                     
        `;
        list.appendChild(div);
    });
}

function deleteProduct(index) {
    products.splice(index, 1);
    localStorage.setItem('products', JSON.stringify(products));
    renderProducts();
}

function sendProduct(index) {
    const product = products[index];
    const message = `الاسم: ${product.name}%nالسعر: ${product.price} جنيه%n${product.image}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/201094469361?text=${encodedMessage = null}`;
    window.open(whatsappUrl, '_blank');
}

renderProducts();