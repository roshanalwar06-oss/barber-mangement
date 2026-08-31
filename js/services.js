document.addEventListener("DOMContentLoaded", () => {

    const modal = document.getElementById("serviceModal");

    const addBtn =
        document.getElementById("addServiceBtn");

    const closeBtn =
        document.getElementById("closeServiceModal");

    const cancelBtn =
        document.getElementById("cancelService");

    const form =
        document.getElementById("serviceForm");

    const grid =
        document.getElementById("servicesGrid");

    const search =
        document.getElementById("serviceSearch");

    const categories =
        document.querySelectorAll(".service-category");


    /* OPEN MODAL */

    addBtn.addEventListener("click", () => {

        modal.classList.add("show");

        document
            .getElementById("serviceName")
            .focus();

    });


    /* CLOSE MODAL */

    function closeModal() {

        modal.classList.remove("show");

        form.reset();

    }


    closeBtn.addEventListener(
        "click",
        closeModal
    );


    cancelBtn.addEventListener(
        "click",
        closeModal
    );


    modal.addEventListener("click", event => {

        if (event.target === modal) {

            closeModal();

        }

    });


    /* ADD SERVICE */

    form.addEventListener("submit", event => {

        event.preventDefault();


        const name =
            document
                .getElementById("serviceName")
                .value
                .trim();


        const price =
            document
                .getElementById("servicePrice")
                .value;


        const category =
            document
                .getElementById("serviceCategory")
                .value;


        const duration =
            document
                .getElementById("serviceDuration")
                .value;


        const description =
            document
                .getElementById("serviceDescription")
                .value
                .trim();


        if (!name || !price) {

            return;

        }


        const categoryLabel =
            category.toUpperCase();


        const icons = {

            haircut: "bi-scissors",

            beard: "bi-person",

            styling: "bi-stars",

            package: "bi-gem"

        };


        const card =
            document.createElement("div");


        card.className =
            "service-card";


        card.dataset.category =
            category;


        card.innerHTML = `

            <div class="service-card-top">

                <div class="service-big-icon">

                    <i class="bi ${icons[category]}"></i>

                </div>


                <button class="service-menu">

                    <i class="bi bi-three-dots"></i>

                </button>

            </div>


            <div class="service-card-content">

                <span class="service-tag">

                    ${categoryLabel}

                </span>


                <h3>
                    ${name}
                </h3>


                <p>

                    ${description || "Professional barber service."}

                </p>

            </div>


            <div class="service-meta">

                <div>

                    <span>
                        Price
                    </span>

                    <strong>
                        ₹${Number(price).toLocaleString("en-IN")}
                    </strong>

                </div>


                <div>

                    <span>
                        Duration
                    </span>

                    <strong>
                        ${duration}
                    </strong>

                </div>

            </div>


            <div class="service-footer">

                <span class="service-status active">

                    <i class="bi bi-circle-fill"></i>

                    Active

                </span>


                <span class="booking-count">

                    0 bookings

                </span>

            </div>

        `;


        grid.prepend(card);


        closeModal();


        alert(
            `${name} has been added successfully.`
        );


        applyFilters();

    });


    /* CATEGORY FILTER */

    categories.forEach(categoryBtn => {

        categoryBtn.addEventListener("click", () => {

            categories.forEach(btn => {

                btn.classList.remove("active");

            });


            categoryBtn.classList.add("active");


            applyFilters();

        });

    });


    /* SEARCH */

    search.addEventListener(
        "input",
        applyFilters
    );


    function applyFilters() {

        const searchValue =
            search.value
                .toLowerCase()
                .trim();


        const activeCategory =
            document
                .querySelector(".service-category.active")
                .dataset
                .category;


        document
            .querySelectorAll(".service-card")
            .forEach(card => {

                const text =
                    card.textContent
                        .toLowerCase();


                const category =
                    card.dataset.category;


                const matchesSearch =
                    text.includes(searchValue);


                const matchesCategory =
                    activeCategory === "all" ||
                    category === activeCategory;


                card.style.display =
                    matchesSearch &&
                    matchesCategory
                        ? ""
                        : "none";

            });

    }

});