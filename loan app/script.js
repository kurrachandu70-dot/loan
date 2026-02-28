const form = document.getElementById("financeForm");
const customerList = document.getElementById("customerList");

// Load stored data
let customers = JSON.parse(localStorage.getItem("customers")) || [];
displayCustomers();

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const loan = document.getElementById("loan").value;

    const customer = { name, phone, loan };

    customers.push(customer);
    localStorage.setItem("customers", JSON.stringify(customers));

    displayCustomers();
    form.reset();
});

function displayCustomers() {
    customerList.innerHTML = "";

    customers.forEach((customer, index) => {
        const div = document.createElement("div");
        div.classList.add("record");
        div.innerHTML = `
            <strong>Name:</strong> ${customer.name} <br>
            <strong>Phone:</strong> ${customer.phone} <br>
            <strong>Loan:</strong> ₹${customer.loan}
        `;
        customerList.appendChild(div);
    });
}