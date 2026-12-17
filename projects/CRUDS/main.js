let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");

let mood = "create";
let tem = null;
let searchMood = "title";

// Calculate total
function getTotal(){
    if (price.value !== ""){
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = "#040";
        return result;
    } else {
        total.innerHTML = "";
        total.style.background = "brown";
        return null;
    }
}

// Load saved products
let dataPro;
try {
    dataPro = localStorage.getItem("product") !== null
        ? JSON.parse(localStorage.getItem("product"))
        : [];
    if (!Array.isArray(dataPro)) dataPro = [];
} catch (error) {
    dataPro = [];
}

// Create / update product
submit.onclick = function(){
    let quantity = mood === "update" ? 1 : (count.value === "" ? 1 : Number(count.value));
    let newPro = {
        title: title.value.trim().toLowerCase(),
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: getTotal(),
        count: quantity,
        category: category.value.trim().toLowerCase()
    };

    if (newPro.title !== "" && price.value !== "" && newPro.category !== "" &&
        Number.isFinite(Number(price.value)) && Number.isInteger(quantity) &&
        quantity >= 1 && quantity < 100) {

        if (mood === "create"){
            for (let x = 0; x < quantity; x++){
                dataPro.push({...newPro});
            }
        } else {
            dataPro[tem] = newPro;
            mood = "create";
            submit.innerHTML = "Create";
            count.style.display = "block";
            tem = null;
        }

        localStorage.setItem("product", JSON.stringify(dataPro));
        clearData();
        showData();
    } else {
        alert("Please enter a title, a valid price, a category, and a count from 1 to 99.");
    }
};

// Clear inputs
function clearData(){
    title.value = "";
    price.value = "";
    taxes.value = "";
    ads.value = "";
    discount.value = "";
    total.innerHTML = "";
    total.style.background = "brown";
    count.value = "";
    category.value = "";
}

// Escape user text before inserting it into table HTML
function escapeHTML(value){
    return String(value ?? "").replace(/[&<>"']/g, function(char){
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

// Render products
function showData(){
    let table = "";
    for(let i = 0; i < dataPro.length; i++){
        table += `
            <tr>
                <td>${i+1}</td>
                <td>${escapeHTML(dataPro[i].title)}</td>
                <td>${escapeHTML(dataPro[i].price)}</td>
                <td>${escapeHTML(dataPro[i].taxes)}</td>
                <td>${escapeHTML(dataPro[i].ads)}</td>
                <td>${escapeHTML(dataPro[i].discount)}</td>
                <td>${escapeHTML(dataPro[i].total)}</td>
                <td>${escapeHTML(dataPro[i].category)}</td>
                <td><button onclick="updateData(${i});">update</button></td>
                <td><button onclick="deleteData(${i});">delete</button></td>
            </tr>
        `;
    }

    document.getElementById("tbody").innerHTML = table;
    let btnDelete = document.getElementById("deleteAll");

    if(dataPro.length > 0){
        btnDelete.innerHTML = `<button onclick="deleteAll()">Delete All (${dataPro.length})</button>`;
    } else {
        btnDelete.innerHTML = "";
    }
}

// Delete one product
function deleteData(i){
    dataPro.splice(i, 1);
    localStorage.setItem("product", JSON.stringify(dataPro));
    showData();
}

// Delete all products without clearing unrelated localStorage data
function deleteAll(){
    dataPro = [];
    localStorage.removeItem("product");
    showData();
}

// Update product
function updateData(i){
    title.value = dataPro[i].title;
    price.value = dataPro[i].price;
    taxes.value = dataPro[i].taxes;
    ads.value = dataPro[i].ads;
    discount.value = dataPro[i].discount;
    category.value = dataPro[i].category;
    count.style.display = "none";
    getTotal();
    submit.innerHTML = "Update";
    mood = "update";
    tem = i;
    scroll({
        top: 0,
        behavior: "smooth"
    });
}

// Search mode
function getSearchMood(id){
    // The original search input has no id, so select it by its existing class structure.
    let search = document.querySelector(".searchBlock input[type='search']");
    if (!search) return;

    if (id === "searchTitle"){
        searchMood = "title";
        search.placeholder = "Search By Title";
    } else {
        searchMood = "category";
        search.placeholder = "Search By Category";
    }

    search.focus();
    search.value = "";
    showData();
}

// Search products by title or category
function searchData(value){
    let table = "";
    let searchValue = String(value ?? "").trim().toLowerCase();

    for(let i = 0; i < dataPro.length; i++){
        let field = searchMood === "title" ? dataPro[i].title : dataPro[i].category;
        if (String(field ?? "").toLowerCase().includes(searchValue)){
            table += `
                <tr>
                    <td>${i+1}</td>
                    <td>${escapeHTML(dataPro[i].title)}</td>
                    <td>${escapeHTML(dataPro[i].price)}</td>
                    <td>${escapeHTML(dataPro[i].taxes)}</td>
                    <td>${escapeHTML(dataPro[i].ads)}</td>
                    <td>${escapeHTML(dataPro[i].discount)}</td>
                    <td>${escapeHTML(dataPro[i].total)}</td>
                    <td>${escapeHTML(dataPro[i].category)}</td>
                    <td><button onclick="updateData(${i});">update</button></td>
                    <td><button onclick="deleteData(${i});">delete</button></td>
                </tr>
            `;
        }
    }

    document.getElementById("tbody").innerHTML = table;
}

showData();
