// ============================
// Local Storage
// ============================

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

let editId = null;

// Display Existing Data
displayTransactions();

// ============================
// Add / Update Transaction
// ============================

function addTransaction() {

    let description = document.getElementById("description").value.trim();
    let amount = Number(document.getElementById("amount").value);
    let category = document.getElementById("category").value;
    let type = document.getElementById("type").value;

    if (description === "" || amount <= 0) {
        alert("Please enter valid details!");
        return;
    }

    // UPDATE
    if (editId !== null) {

        transactions = transactions.map(item => {

            if (item.id === editId) {

                return {
                    ...item,
                    description,
                    amount,
                    category,
                    type
                };

            }

            return item;

        });

        editId = null;

        document.getElementById("addBtn").innerHTML =
        '<i class="fa-solid fa-plus"></i> Add Transaction';

    }

    // ADD
    else {

        let transaction = {

            id: Date.now(),

            date: new Date().toLocaleDateString(),

            description,

            category,

            amount,

            type

        };

        transactions.push(transaction);

    }

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    clearForm();

    displayTransactions();

}

// ============================
// Display Transactions
// ============================

function displayTransactions(list = transactions) {

    let tbody = document.getElementById("transactionList");

    tbody.innerHTML = "";

    let income = 0;

    let expense = 0;

    list.forEach((item) => {

        let row = document.createElement("tr");

        row.innerHTML = `

        <td>${item.date}</td>

        <td>${item.description}</td>

        <td>${item.category}</td>

        <td>${item.type}</td>

        <td>₹${item.amount}</td>

        <td>

            <button
            class="editBtn"
            onclick="editTransaction(${item.id})">

            Edit

            </button>

            <button
            class="deleteBtn"
            onclick="deleteTransaction(${item.id})">

            Delete

            </button>

        </td>

        `;

        tbody.appendChild(row);

        if(item.type==="income"){

            income += item.amount;

        }

        else{

            expense += item.amount;

        }

    });

    document.getElementById("income").innerText =
"₹" + income.toLocaleString("en-IN");

    document.getElementById("expense").innerText =
"₹" + expense.toLocaleString("en-IN");

    document.getElementById("balance").innerText =
"₹" + (income - expense).toLocaleString("en-IN");

}

// ============================
// Edit Transaction
// ============================

function editTransaction(id){

    let transaction = transactions.find(item=>item.id===id);

    document.getElementById("description").value =
    transaction.description;

    document.getElementById("amount").value =
    transaction.amount;

    document.getElementById("category").value =
    transaction.category;

    document.getElementById("type").value =
    transaction.type;

    editId = id;

    document.getElementById("addBtn").innerHTML =
    '<i class="fa-solid fa-pen"></i> Update Transaction';

}

// ============================
// Clear Form
// ============================

function clearForm(){

    document.getElementById("description").value="";

    document.getElementById("amount").value="";

    document.getElementById("category").selectedIndex=0;

    document.getElementById("type").selectedIndex=0;

}

// ============================
// Delete Transaction
// ============================

function deleteTransaction(id){

    let confirmDelete = confirm("Delete this transaction?");

    if(!confirmDelete) return;

    transactions = transactions.filter(item => item.id !== id);

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    displayTransactions();

}

// ============================
// Search Transaction
// ============================

function searchTransaction(){

    let search = document
    .getElementById("search")
    .value
    .toLowerCase();

    let filter = document
    .getElementById("filterCategory")
    .value;

    let filtered = transactions.filter(item=>{

        let matchSearch =
        item.description.toLowerCase().includes(search);

        let matchCategory =
        filter==="All" || item.category===filter;

        return matchSearch && matchCategory;

    });

    displayTransactions(filtered);

}

// ============================
// Category Filter
// ============================

function filterCategory(){

    searchTransaction();

}

// ============================
// Enter Key Support
// ============================

document
.getElementById("amount")
.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        addTransaction();

    }

});

// ============================
// Notification
// ============================

function showMessage(message){

    alert(message);

}

// ============================
// Total Transactions
// ============================

function totalTransactions(){

    console.log(
        "Total Transactions : " +
        transactions.length
    );

}

totalTransactions();