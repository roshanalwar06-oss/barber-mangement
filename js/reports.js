document.addEventListener("DOMContentLoaded", () => {

    const period = document.getElementById("reportPeriod");
    const exportBtn = document.getElementById("exportReport");
    const search = document.getElementById("reportSearch");


    /* REPORT PERIOD */

    period.addEventListener("change", () => {

        const selected =
            period.options[period.selectedIndex].text;

        alert(`Report period changed to ${selected}.`);

    });


    /* EXPORT REPORT */

    exportBtn.addEventListener("click", () => {

        const selected =
            period.options[period.selectedIndex].text;

        alert(
            `${selected} report is ready to export.`
        );

    });


    /* SEARCH */

    search.addEventListener("input", () => {

        const value =
            search.value.toLowerCase().trim();

        document
            .querySelectorAll(
                ".panel, .stat-card"
            )
            .forEach(element => {

                const text =
                    element.textContent.toLowerCase();

                if (!value) {

                    element.style.display = "";

                    return;

                }

                element.style.display =
                    text.includes(value)
                        ? ""
                        : "none";

            });

    });

});