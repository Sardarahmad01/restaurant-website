
document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile navigation
    const menuToggle = document.querySelector("#menu-toggle");
      const navMenu = document.querySelector("#nav-menu");

        if (menuToggle && navMenu) {
            menuToggle.addEventListener("click", () => {
                  const isOpen = navMenu.classList.toggle("active");
                        menuToggle.setAttribute("aria-expanded", String(isOpen));
                            });

                                navMenu.querySelectorAll("a").forEach(link => {
                                      link.addEventListener("click", () => {
                                              navMenu.classList.remove("active");
                                                      menuToggle.setAttribute("aria-expanded", "false");
                                                            });
                                                                });
                                                                  }

                                                                    // 2. Menu category filters
                                                                      const filterButtons = document.querySelectorAll(".filter-btn");
                                                                        const menuItems = document.querySelectorAll(".menu-item");

                                                                          filterButtons.forEach(button => {
                                                                              button.addEventListener("click", () => {
                                                                                    const category = button.dataset.category;

                                                                                          filterButtons.forEach(btn => btn.classList.remove("active"));
                                                                                                button.classList.add("active");

                                                                                                      menuItems.forEach(item => {
                                                                                                              const itemCategory = item.dataset.category;
                                                                                                                      item.hidden = category !== "all" && itemCategory !== category;
                                                                                                                            });
                                                                                                                                });
                                                                                                                                  });

                                                                                                                                    // 3. WhatsApp inquiry buttons
                                                                                                                                      const whatsappNumber = "923326202376";

                                                                                                                                        document.querySelectorAll(".whatsapp-btn").forEach(button => {
                                                                                                                                            button.addEventListener("click", event => {
                                                                                                                                                  event.preventDefault();

                                                                                                                                                        const message = button.dataset.message ||
                                                                                                                                                                "Hello Mashal Restaurant! Please share your latest menu and prices.";

                                                                                                                                                                      const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
                                                                                                                                                                            window.open(url, "_blank", "noopener,noreferrer");
                                                                                                                                                                                });
                                                                                                                                                                                  });

                                                                                                                                                                                    // 4. Automatic footer year
                                                                                                                                                                                      const yearElement = document.querySelector("#current-year");

                                                                                                                                                                                        if (yearElement) {
                                                                                                                                                                                            yearElement.textContent = new Date().getFullYear();
                                                                                                                                                                                              }
                                                                                                                                                                                              });
                                                                                                                                                                                              