document.addEventListener("DOMContentLoaded", () => {

    const modal = document.getElementById("appointmentModal");

    const addBtn =
        document.getElementById("addAppointmentBtn");

    const closeBtn =
        document.getElementById("closeAppointmentModal");

    const cancelBtn =
        document.getElementById("cancelAppointment");

    const form =
        document.getElementById("appointmentForm");

    const table =
        document.getElementById("appointmentTable");

    const search =
        document.getElementById("appointmentSearch");

    const filter =
        document.getElementById("appointmentFilter");



    /* OPEN MODAL */

    addBtn.addEventListener("click", () => {

        modal.classList.add("show");

        document
            .getElementById("appointmentCustomer")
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



    /* CREATE APPOINTMENT */

    form.addEventListener("submit", event => {

        event.preventDefault();


        const customer =
            document
                .getElementById("appointmentCustomer")
                .value
                .trim();


        const date =
            document
                .getElementById("appointmentDate")
                .value;


        const time =
            document
                .getElementById("appointmentTime")
                .value;


        const barber =
            document
                .getElementById("appointmentBarber")
                .value;


        const service =
            document
                .getElementById("appointmentService")
                .value;


        if (!customer || !date || !time) {

            return;

        }



        const initials = customer
            .split(" ")
            .map(word => word[0])
            .join("")
            .substring(0, 2)
            .toUpperCase();



        const formattedDate =
            new Date(date + "T00:00:00")
                .toLocaleDateString(
                    "en-US",
                    {
                        month: "short",
                        day: "numeric",
                        year: "numeric"
                    }
                );



        const formattedTime =
            new Date(`1970-01-01T${time}`)
                .toLocaleTimeString(
                    "en-US",
                    {
                        hour: "numeric",
                        minute: "2-digit"
                    }
                );



        const row =
            document.createElement("tr");


        row.dataset.status = "upcoming";


        row.innerHTML = `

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
                            New appointment
                        </span>

                    </div>

                </div>

            </td>


            <td>
                ${formattedDate}
            </td>


            <td>
                ${formattedTime}
            </td>


            <td>
                ${barber}
            </td>


            <td>
                ${service}
            </td>


            <td>
                ₹350
            </td>


            <td>

                <span class="status-badge regular">
                    Upcoming
                </span>

            </td>

        `;


        table.prepend(row);


        closeModal();


        alert(
            `Appointment created for ${customer}.`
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


                const status =
                    row.dataset.status;



                const matchesSearch =
                    text.includes(searchValue);


                const matchesFilter =
                    filterValue === "all" ||
                    status === filterValue;



                row.style.display =
                    matchesSearch &&
                    matchesFilter
                        ? ""
                        : "none";

            });

    }



    /* CALENDAR DAY SELECTION */

    document
        .querySelectorAll(".calendar-day:not(.muted)")
        .forEach(day => {

            day.addEventListener("click", () => {

                document
                    .querySelectorAll(".calendar-day")
                    .forEach(item => {

                        item.classList.remove(
                            "active-day"
                        );

                    });


                day.classList.add("active-day");

            });

        });



    /* CALENDAR NAVIGATION */

    const prevMonth =
        document.getElementById("prevMonth");

    const nextMonth =
        document.getElementById("nextMonth");


    prevMonth.addEventListener("click", () => {

        alert("Previous month selected.");

    });


    nextMonth.addEventListener("click", () => {

        alert("Next month selected.");

    });

});