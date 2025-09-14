let create = document.getElementById("create")
let table = document.querySelector("table tbody")
let editindex = null
let allItems = document.getElementById("deleteCount")
let totalspan = document.getElementById("total")

// inputs //
let titlei = document.getElementById("title")
let pricei = document.getElementById("price")
let taxesi = document.getElementById("taxes")
let adsi = document.getElementById("ads")
let discounti = document.getElementById("discount")
let counti = document.getElementById("count")
let categoryi = document.getElementById("category")
let searchi = document.getElementById("search")

// search mode 
let searchM = ""
document.getElementById("searchTitle").addEventListener("click", () => {
    searchM = "title"
    searchi.focus()
    searchi.value = ""
    searchi.placeholder = "Search by Title...";
})
document.getElementById("searchCategory").addEventListener("click", () => {
    searchM = "category"
    searchi.focus()
    searchi.value = ""
    searchi.placeholder = "Search by Category...";
})

// bydefault
counti.value = 1

// local storage //
let rows = JSON.parse(localStorage.getItem("products")) || [
    {
        id: 1,
        title: "lenovo",
        price: 2000,
        taxes: 4,
        ads: 23,
        discount: 10,
        catigory: "laptop",
        count: 2,
        total: 4034
    }
]

// display total
function displayTotal() {
    totalspan.innerText = calcTotal()
}


renderTable()
// add new row //
create.addEventListener("click", addrow)
function addrow() {
    if (create.innerText === "Create" && titlei.value && pricei.value && taxesi.value && adsi.value && discounti.value && counti.value && categoryi.value) {
        let newrow = {
            // last id +1
            id: rows.length ? rows[rows.length - 1].id + 1 : 1,
            title: titlei.value,
            price: +pricei.value,
            taxes: +taxesi.value,
            ads: +adsi.value,
            discount: +discounti.value,
            catigory: categoryi.value,
            count: +counti.value,
            total: calcTotal()
        }
        rows.push(newrow)
        Swal.fire({
            position: "center",
            icon: "success",
            title: "Added successfully",
            showConfirmButton: false,
            timer: 1500
        });
        clearForm()
    }
    else if (create.innerText === "Update" && titlei.value && pricei.value && taxesi.value && adsi.value && discounti.value && counti.value && categoryi.value) {
        rows[editindex].title = titlei.value
        rows[editindex].price = +pricei.value
        rows[editindex].taxes = +taxesi.value
        rows[editindex].ads = +adsi.value
        rows[editindex].total = calcTotal()
        rows[editindex].discount = +discounti.value
        rows[editindex].catigory = categoryi.value
        rows[editindex].count = +counti.value
        create.classList.remove("btn-success")
        create.classList.add("btn-secondary")
        create.innerText = "Create"
        Swal.fire({
            position: "center",
            icon: "success",
            title: "Updated successfully",
            showConfirmButton: false,
            timer: 1500
        });
        clearForm()
    }
    else {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Some data are missing",
            buttonsStyling: false
        });
    }
    localStorage.setItem("products", JSON.stringify(rows))
    renderTable()
}

// delete row //
function delrow(id) {
    let index = rows.findIndex(row => row.id === id);
    rows.splice(index, 1)
    localStorage.setItem("products", JSON.stringify(rows))
    renderTable()
}

// update //
function updaterow(id) {
    let index = rows.findIndex(row => row.id === id);
    editindex = index
    titlei.value = rows[index].title
    pricei.value = rows[index].price
    taxesi.value = rows[index].taxes
    adsi.value = rows[index].ads
    discounti.value = rows[index].discount
    categoryi.value = rows[index].catigory
    counti.value = rows[index].count
    displayTotal()
    create.classList.remove("btn-secondary")
    create.classList.add("btn-success")
    create.innerText = "Update"
}

// search
function searchData(value) {
    if (searchM === "title") {
        table.innerHTML = ''
        for (let i = 0; i < rows.length; i++) {
            if (rows[i].title.includes(value)) {
                table.innerHTML += `
        <tr>
            <td>${rows[i].id}</td>
            <td>${rows[i].title}</td>
            <td>${rows[i].price}</td>
            <td>${rows[i].count}</td>
            <td>${rows[i].taxes}</td>
            <td>${rows[i].ads}</td>
            <td>${rows[i].discount}</td>
            <td>${rows[i].total}</td>
            <td>${rows[i].catigory}</td>
            <td>
                <button onclick="updaterow(${rows[i].id})" class="upd btn btn-success p-1 m-0">update</button>
            </td>
            <td>
                <button onclick="delrow(${rows[i].id})" class="del btn btn-danger p-1 m-0">delete</button>
            </td>
        </tr>
        `;
            }
        }
    }
    else if (searchM === "category") {
        table.innerHTML = ''
        for (let i = 0; i < rows.length; i++) {
            if (rows[i].catigory.includes(value)) {
                table.innerHTML += `
        <tr>
            <td>${rows[i].id}</td>
            <td>${rows[i].title}</td>
            <td>${rows[i].price}</td>
            <td>${rows[i].count}</td>
            <td>${rows[i].taxes}</td>
            <td>${rows[i].ads}</td>
            <td>${rows[i].discount}</td>
            <td>${rows[i].total}</td>
            <td>${rows[i].catigory}</td>
            <td>
                <button onclick="updaterow(${rows[i].id})" class="upd btn btn-success p-1 m-0">update</button>
            </td>
            <td>
                <button onclick="delrow(${rows[i].id})" class="del btn btn-danger p-1 m-0">delete</button>
            </td>
        </tr>
        `;
            }
        }
    }
    else {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Please Choose search mode",
            buttonsStyling: false
        });
    }
}

// delete all 
document.getElementById("deleteAll").addEventListener("click",()=>{
    rows=[]
    localStorage.setItem("products", JSON.stringify(rows))
    renderTable()
})


function renderTable() {
    allItems.innerText = `(${rows.length})`
    table.innerHTML = ""
    rows.forEach((row) => {
        table.innerHTML += `
        <tr>
            <td>${row.id}</td>
            <td>${row.title}</td>
            <td>${row.price}</td>
            <td>${row.count}</td>
            <td>${row.taxes}</td>
            <td>${row.ads}</td>
            <td>${row.discount}</td>
            <td>${row.total}</td>
            <td>${row.catigory}</td>
            <td>
                <button onclick="updaterow(${row.id})" class="upd btn btn-success p-1 m-0">update</button>
            </td>
            <td>
                <button onclick="delrow(${row.id})" class="del btn btn-danger p-1 m-0">delete</button>
            </td>
        </tr>
        `
    })
}

function calcTotal() {
    let total = (+(pricei.value) + +(taxesi.value) + +(adsi.value) - +(discounti.value)) * +(counti.value)
    return total
}

function clearForm() {
    titlei.value = ""
    pricei.value = ""
    taxesi.value = ""
    adsi.value = ""
    discounti.value = ""
    counti.value = 1
    categoryi.value = ""
    totalspan.innerText = ''
    searchi.value = ""
}
