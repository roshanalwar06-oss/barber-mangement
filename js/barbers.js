document.addEventListener("DOMContentLoaded", () => {

    const modal = document.getElementById("barberModal");
    const addBtn = document.getElementById("addBarberBtn");
    const closeBtn = document.getElementById("closeBarberModal");
    const cancelBtn = document.getElementById("cancelBarber");
    const form = document.getElementById("barberForm");
    const cards = document.getElementById("barberCards");
    const search = document.getElementById("barberSearch");
    const filter = document.getElementById("barberFilter");
    const totalBarbers = document.getElementById("totalBarbers");

    let barberCount = 8;

    addBtn.addEventListener("click", () => {
        modal.classList.add("show");
        document.getElementById("barberName").focus();
    });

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

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document.getElementById("barberName").value.trim();
        const specialization =
            document.getElementById("barberSpecialization").value;

        if (!name) return;

        const initials = name
            .split(" ")
            .map(word => word[0])
            .join("")
            .substring(0, 2)
            .toUpperCase();

        const card = document.createElement("div");

        card.className = "barber-profile-card";
        card.dataset.status = "available";

        card.innerHTML = `
            <div class="barber-card-top">

                <div class="large-barber-avatar">
                    ${initials}
                </div>

                <span class="online-status available-status">
                    <i class="bi bi-circle-fill"></i>
                    Available
                </span>

                <button class="card-menu">
                    <i class="bi bi-three-dots"></i>
                </button>

            </div>

            <div class="barber-card-info">

                <h3>${name}</h3>

                <p>${specialization}</p>

                <div class="rating">
                    <i class="bi bi-star-fill"></i>
                    <strong>New</strong>
                    <span>No reviews</span>
                </div>

            </div>

            <div class="barber-card-stats">

                <div>
                    <strong>0</strong>
                    <span>Bookings</span>
                </div>

                <div>
                    <strong>₹0</strong>
                    <span>Revenue</span>
                </div>

                <div>
                    <strong>—</strong>
                    <span>Rating</span>
                </div>

            </div>

            <button class="view-profile">
                View Profile
                <i class="bi bi-arrow-right"></i>
            </button>
        `;

        cards.prepend(card);

        barberCount++;
        totalBarbers.textContent =
            String(barberCount).padStart(2, "0");

        closeModal();

        alert(`${name} has been added to the barber team.`);

        applyFilters();
    });

    search.addEventListener("input", applyFilters);
    filter.addEventListener("change", applyFilters);

    function applyFilters() {

        const searchValue =
            search.value.toLowerCase().trim();

        const filterValue = filter.value;

        document.querySelectorAll(".barber-profile-card").forEach(card => {

            const text = card.textContent.toLowerCase();
            const status = card.dataset.status;

            const matchesSearch =
                text.includes(searchValue);

            const matchesFilter =
                filterValue === "all" ||
                status === filterValue;

            card.style.display =
                matchesSearch && matchesFilter
                    ? ""
                    : "none";
        });
    }

});