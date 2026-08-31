document.addEventListener("DOMContentLoaded", () => {

    const tabs =
        document.querySelectorAll(".settings-tab");

    const sections =
        document.querySelectorAll(".settings-section");

    const saveBtn =
        document.getElementById("saveSettings");

    const search =
        document.getElementById("settingsSearch");


    /* SETTINGS TABS */

    tabs.forEach(tab => {

        tab.addEventListener("click", () => {

            const section =
                tab.dataset.section;


            tabs.forEach(item => {

                item.classList.remove("active");

            });


            sections.forEach(item => {

                item.classList.remove("active");

            });


            tab.classList.add("active");


            const selected =
                document.querySelector(
                    `[data-content="${section}"]`
                );


            if (selected) {

                selected.classList.add("active");

            }

        });

    });



    /* SAVE SETTINGS */

    saveBtn.addEventListener("click", () => {

        saveBtn.innerHTML = `
            <i class="bi bi-check-lg"></i>
            Saved
        `;


        saveBtn.classList.add("saved");


        setTimeout(() => {

            saveBtn.innerHTML = `
                <i class="bi bi-check-lg"></i>
                Save Changes
            `;

            saveBtn.classList.remove("saved");

        }, 1800);

    });



    /* SEARCH SETTINGS */

    search.addEventListener("input", () => {

        const value =
            search.value
                .toLowerCase()
                .trim();


        if (!value) {

            sections.forEach(section => {

                section.style.display = "";

            });

            return;

        }


        sections.forEach(section => {

            const text =
                section.textContent
                    .toLowerCase();


            section.style.display =
                text.includes(value)
                    ? "block"
                    : "none";

        });

    });



    /* SWITCH FEEDBACK */

    document
        .querySelectorAll(".switch input")
        .forEach(toggle => {

            toggle.addEventListener("change", () => {

                const setting =
                    toggle
                        .closest(".preference-row");


                if (setting) {

                    setting.style.opacity =
                        toggle.checked
                            ? "1"
                            : ".55";

                }

            });

        });

});