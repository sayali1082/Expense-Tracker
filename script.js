let expenseName = document.querySelector(".name");
let amount = document.querySelector(".amount");
let list = document.querySelector(".list");
let date = document.querySelector(".date");
let addBtn = document.querySelector(".button");
let tableBody = document.querySelector(".expense-list");
let p = document.querySelector(".total p")
let totalAmt = document.querySelector(".total-amount")
let total = 0;


addBtn.addEventListener("click", function () {

    let name = expenseName.value;
    let amt = amount.value;
    let cat = list.value;
    let dt = date.value;

    if (name === "" || amt === "" || dt === "") {
        alert("Please fill all fields");
        return;
    }

    let row = document.createElement("tr");

    row.innerHTML = `
        <td>${name}</td>
        <td>₹${amt}</td>
        <td>${cat}</td>
        <td>${dt}</td>
        <td>
            <button class="edit">Edit</button>
            <button class="delete">Delete</button>
        </td>
    `;
    
    let deleteBtn = row.querySelector(".delete");

    deleteBtn.addEventListener("click", function () {
        row.remove();
        
    });

    tableBody.appendChild(row);

    tableBody.appendChild(row);

    total += Number(amt);

    totalAmt.textContent = total;

   
    expenseName.value = "";
    amount.value = "";
    list.selectedIndex = 0;
    date.value = "";
});
