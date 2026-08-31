document.addEventListener("DOMContentLoaded", () => {

    const modal = document.getElementById("paymentModal");
    const addBtn = document.getElementById("recordPaymentBtn");
    const closeBtn = document.getElementById("closePaymentModal");
    const cancelBtn = document.getElementById("cancelPayment");
    const form = document.getElementById("paymentForm");
    const table = document.getElementById("paymentTable");
    const search = document.getElementById("paymentSearch");
    const filter = document.getElementById("paymentFilter");


    /* OPEN MODAL */

    addBtn.addEventListener("click", () => {

        modal.classList.add("show");

        document
            .getElementById("paymentCustomer")
            .focus();

    });


    /* CLOSE MODAL */

    function closeModal() {

        modal.classList.remove("show");

        form.reset();

    }


    closeBtn.addEventListener("click", closeModal);

    cancelBtn.addEventListener("click", closeModal);


    modal.addEventListener("click", event => {

        if (event.target === modal) {

            closeModal();

        }

    });


    /* RECORD PAYMENT */

    form.addEventListener("submit", event => {

        event.preventDefault();


        const customer =
            document
                .getElementById("paymentCustomer")
                .value
                .trim();


        const amount =
            document
                .getElementById("paymentAmount")
                .value;


        const service =
            document
                .getElementById("paymentService")
                .value;


        const method =
            document
                .getElementById("paymentMethod")
                .value;


        if (!customer || !amount) {

            return;

        }


        const initials = customer
            .split(" ")
            .map(word => word[0])
            .join("")
            .substring(0, 2)
            .toUpperCase();


        const methodNames = {

            cash: "Cash",
            upi: "UPI",
            card: "Card"

        };


        const methodIcons = {

            cash: "bi-cash",
            upi: "bi-phone",
            card: "bi-credit-card"

        };


        const now =
            new Date()
                .toLocaleString(
                    "en-US",
                    {
                        month: "short",
                        day: "numeric",
                        hour: "numeric",
                        minute: "2-digit"
                    }
                );


        const transactionId =
            "#TXN-" +
            Math.floor(
                80000 + Math.random() * 9999
            );


        const row =
            document.createElement("tr");


        row.dataset.method = method;


        row.innerHTML = `

            <td>

                <span class="transaction-id">
                    ${transactionId}
                </span>

            </td>


            <td>

                <div class="table-person">

                    <div class="person-avatar">
                        ${initials}
                    </div>

                    <div>

                        <strong>
                            ${customer}
                        </strong>

                        <span>
                            Customer
                        </span>

                    </div>

                </div>

            </td>


            <td>
                ${service}
            </td>


            <td>

                <span class="payment-method-badge">

                    <i class="bi ${methodIcons[method]}"></i>

                    ${methodNames[method]}

                </span>

            </td>


            <td>
                ${now}
            </td>


            <td>

                <strong class="amount">
                    ₹${Number(amount).toLocaleString("en-IN")}
                </strong>

            </td>


            <td>

                <span class="status-badge paid">
                    Paid
                </span>

            </td>

        `;


        table.prepend(row);


        closeModal();


        alert(
            `Payment of ₹${Number(amount).toLocaleString("en-IN")} recorded successfully.`
        );


        applyFilters();

    });


    /* SEARCH */

    search.addEventListener(
        "input",
        applyFilters
    );


    /* FILTER */

    filter.addEventListener(
        "change",
        applyFilters
    );


    function applyFilters() {

        const searchValue =
            search.value
                .toLowerCase()
                .trim();


        const filterValue =
            filter.value;


        table
            .querySelectorAll("tr")
            .forEach(row => {

                const text =
                    row.textContent
                        .toLowerCase();


                const method =
                    row.dataset.method;


                const matchesSearch =
                    text.includes(searchValue);


                const matchesFilter =
                    filterValue === "all" ||
                    method === filterValue;


                row.style.display =
                    matchesSearch &&
                    matchesFilter
                        ? ""
                        : "none";

            });

    }

});