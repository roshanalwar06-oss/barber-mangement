document.addEventListener("DOMContentLoaded", () => {

    const modal = document.getElementById("customerModal");
    const addBtn = document.getElementById("addCustomerBtn");
    const closeBtn = document.getElementById("closeCustomerModal");
    const cancelBtn = document.getElementById("cancelCustomer");
    const form = document.getElementById("customerForm");
    const table = document.getElementById("customerTable");
    const search = document.getElementById("customerSearch");
    const filter = document.getElementById("customerFilter");
    const totalCustomers = document.getElementById("totalCustomers");

    let customerCount = 1284;

    // Open modal
    addBtn.addEventListener("click", () => {
        modal.classList.add("show");
        document.getElementById("customerName").focus();
    });

    // Close modal
    function closeModal() {
        modal.classList.remove("show");
        form.reset();
    }

    closeBtn.addEventListener("click", closeModal);
    cancelBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Add customer
    form.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const phone = document.getElementById("customerPhone").value.trim();
        const email = document.getElementById("customerEmail").value.trim();

        if (!name || !phone) return;

        const initials = name
            .split(" ")
            .map(word => word[0])
            .join("")
            .substring(0, 2)
            .toUpperCase();

        const row = document.createElement("tr");

        row.dataset.type = "regular";

        row.innerHTML = `
            <td>
                <div class="table-person">
                    <div class="person-avatar">${initials}</div>
                    <div>
                        <strong>${name}</strong>
                        <span>${email || "No email added"}</span>
                    </div>
                </div>
            </td>

            <td>${phone}</td>
            <td>Just now</td>
            <td>0</td>
            <td>₹0</td>

            <td>
                <span class="status-badge regular">Regular</span>
            </td>

            <td>
                <button class="table-menu">
                    <i class="bi bi-three-dots"></i>
                </button>
            </td>
        `;

        table.prepend(row);

        customerCount++;
        totalCustomers.textContent = customerCount.toLocaleString();

        closeModal();

        alert(`${name} has been added successfully.`);
    });

    // Search
    search.addEventListener("input", applyFilters);

    // Filter
    filter.addEventListener("change", applyFilters);

    function applyFilters() {

        const searchValue = search.value.toLowerCase().trim();
        const filterValue = filter.value;

        document.querySelectorAll("#customerTable tr").forEach(row => {

            const text = row.textContent.toLowerCase();
            const type = row.dataset.type;

            const matchesSearch = text.includes(searchValue);
            const matchesFilter =
                filterValue === "all" || type === filterValue;

            row.style.display =
                matchesSearch && matchesFilter
                    ? ""
                    : "none";
        });
    }

});