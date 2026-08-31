document.addEventListener("DOMContentLoaded", () => {

    const menuBtn = document.getElementById("menuBtn");
    const sidebar = document.getElementById("sidebar");

    if (menuBtn && sidebar) {
        menuBtn.addEventListener("click", () => {
            sidebar.classList.toggle("open");
        });
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener("click", (event) => {
        if (
            window.innerWidth <= 900 &&
            sidebar &&
            sidebar.classList.contains("open") &&
            !sidebar.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {
            sidebar.classList.remove("open");
        }
    });

    // Keyboard shortcut for search
    document.addEventListener("keydown", (event) => {

        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
            event.preventDefault();

            const searchInput = document.querySelector(".search-box input");

            if (searchInput) {
                searchInput.focus();
            }
        }

        if (event.key === "Escape") {
            document.activeElement?.blur();
        }
    });

    // Search
    const searchInput = document.querySelector(".search-box input");

    if (searchInput) {
        searchInput.addEventListener("input", (event) => {

            const searchValue = event.target.value.toLowerCase().trim();

            document.querySelectorAll(".appointment").forEach(item => {

                const text = item.textContent.toLowerCase();

                item.style.display =
                    !searchValue || text.includes(searchValue)
                        ? "flex"
                        : "none";
            });
        });
    }

    // Simple notification interaction
    const notification = document.querySelector(".notification");

    if (notification) {
        notification.addEventListener("click", () => {

            const dot = notification.querySelector("span");

            if (dot) {
                dot.style.display = "none";
            }

            alert("You have 3 new notifications.");
        });
    }

    // Theme button
    const themeButton = document.querySelector(".icon-btn:first-child");

    if (themeButton) {
        themeButton.addEventListener("click", () => {
            document.body.classList.toggle("light-preview");
        });
    }

});