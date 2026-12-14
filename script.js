const menuItems = [
    {
        title: "Samarqand To'y Oshi",
        category: "quyuq",
        badge: "Quyuq taom",
        desc: "Lazer guruch, mol go'shti, sariq sabzi, no'xat va mayiz bilan maxsus qozonda damlangan an'anaviy palov.",
        price: "35 000 so'm"
    },
    {
        title: "Toshkent Qozon Kabobi",
        category: "quyuq",
        badge: "Quyuq taom",
        desc: "Ziravorlar bilan marinadlangan yumshoq qo'y go'shti va qizartirib qovurilgan kartoshka.",
        price: "42 000 so'm"
    },
    {
        title: "An'anaviy Mastava",
        category: "suyuq",
        badge: "Suyuq taom",
        desc: "Yangi sabzavotlar, guruch va mayda to'g'ralgan go'shtdan tayyorlangan to'yimli suyuq taom. Suzma bilan tortiladi.",
        price: "28 000 so'm"
    },
    {
        title: "Ko'za Sho'rva",
        category: "suyuq",
        badge: "Suyuq taom",
        desc: "Sopol ko'zada past olovda dimlab pishirilgan, xushbo'y ziravorli va vitaminlarga boy sho'rva.",
        price: "30 000 so'm"
    },
    {
        title: "Olot Tandir Somsasi",
        category: "shirinlik",
        badge: "Pishiriq",
        desc: "Yupqa xamir, sersuv go'sht va piyoz solib, cho'g'li tandirda qizartirib pishirilgan issiq somsa.",
        price: "12 000 so'm"
    },
    {
        title: "Chak-chak va Ko'k choy",
        category: "shirinlik",
        badge: "Shirinlik",
        desc: "Tabiiy tog' asali bilan qorilgan milliy shirinlik hamda xushbo'y limoni bor ko'k choy to'plami.",
        price: "18 000 so'm"
    }
];

const setItems = [
    {
        title: "Talabalar uchun tushlik",
        category: "hamyonbop",
        badge: "Hamyonbop (1 kishi)",
        desc: "1 porsiya palov, achchiq-chuchuk salati, 1 dona issiq non va 1 choynak ko'k choy.",
        price: "45 000 so'm"
    },
    {
        title: "Oilaviy Dasturxon (4 kishilik)",
        category: "oilaviy",
        badge: "Katta oila uchun",
        desc: "1 kg osh, 4 dona tandir somsa, 2 xil salat, patir non va sharbat to'plami.",
        price: "165 000 so'm"
    },
    {
        title: "Do'stlar davrasi (6 kishilik)",
        category: "oilaviy",
        badge: "Katta oila uchun",
        desc: "Assorti kaboblar (6 six), qozon kabob, suzma, sabzavotli salatlar va choy.",
        price: "240 000 so'm"
    }
];

function renderCards(items, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";
    items.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <div>
                <span class="card-badge">${item.badge}</span>
                <h3>${item.title}</h3>
                <p>${item.desc}</p>
            </div>
            <div class="card-footer">
                <span class="price">${item.price}</span>
                <button class="detail-btn">Batafsil</button>
            </div>
        `;
        card.querySelector(".detail-btn").addEventListener("click", () => openModal(item));
        container.appendChild(card);
    });
}

function setupFilters(filterContainerId, items, targetContainerId) {
    const buttons = document.querySelectorAll(`#${filterContainerId} .filter-btn`);
    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const category = btn.dataset.filter;
            const filtered = category === "all" ? items : items.filter(i => i.category === category);
            renderCards(filtered, targetContainerId);
        });
    });
}

const dishSelect = document.getElementById("dish-select");
const portionInput = document.getElementById("portion-count");
const deliverySelect = document.getElementById("delivery-type");
const orderTotal = document.getElementById("order-total");

function calculateOrder() {
    const price = parseInt(dishSelect.value);
    const count = Math.max(1, parseInt(portionInput.value) || 1);
    const delivery = parseInt(deliverySelect.value);
    const total = (price * count) + delivery;
    orderTotal.textContent = total.toLocaleString("uz-UZ") + " so'm";
}

dishSelect.addEventListener("change", calculateOrder);
portionInput.addEventListener("input", calculateOrder);
deliverySelect.addEventListener("change", calculateOrder);

const bookBtn = document.getElementById("book-btn");
const bookingStatus = document.getElementById("booking-status");

bookBtn.addEventListener("click", () => {
    const name = document.getElementById("guest-name").value.trim();
    const guests = document.getElementById("guest-count").value;
    const time = document.getElementById("booking-time").value;

    if (!name) {
        bookingStatus.innerHTML = "⚠️ Iltimos, ismingizni kiriting!";
        return;
    }
    bookingStatus.innerHTML = `✅ Rahmat, <strong>${name}</strong>! ${guests} kishilik stol soat <strong>${time}</strong> ga band qilindi.`;
});

const modal = document.getElementById("modal");
const closeBtn = document.querySelector(".close-btn");

function openModal(item) {
    document.getElementById("modal-title").textContent = item.title;
    document.getElementById("modal-desc").textContent = item.desc;
    document.getElementById("modal-price").textContent = "Narxi: " + item.price;
    modal.style.display = "flex";
}

closeBtn.addEventListener("click", () => modal.style.display = "none");
window.addEventListener("click", (e) => { if (e.target === modal) modal.style.display = "none"; });

renderCards(menuItems, "menu-container");
renderCards(setItems, "sets-container");
setupFilters("menu-filters", menuItems, "menu-container");
setupFilters("set-filters", setItems, "sets-container");
