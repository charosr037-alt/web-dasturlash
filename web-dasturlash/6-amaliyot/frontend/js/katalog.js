
const API = "http://localhost:3000/api/taomlar";

const taomlarDiv = document.getElementById("taomlar");
const xabar = document.getElementById("xabar");

// Xabar chiqarish
function xabarChiqar(matn, rang = "red") {
    xabar.textContent = matn;
    xabar.style.color = rang;
}

// Taomlarni olish
async function yuklash(q = "") {

    try {
        const res = await fetch(
            API + "?q=" + encodeURIComponent(q)
        );

        if (!res.ok) {
            throw new Error("Serverdan ma'lumot olishda xato");
        }

        const data = await res.json();

        chiqar(data);

        xabarChiqar("", "green");

    } catch (error) {

        taomlarDiv.innerHTML = "";
        xabarChiqar(
            "Server bilan bog'lanib bo'lmadi!"
        );
    }
}

// Taomlarni chiqarish
function chiqar(data) {

    taomlarDiv.innerHTML = "";

    if (data.length === 0) {
        taomlarDiv.textContent = "Taom topilmadi!";
        return;
    }

    data.forEach(taom => {

        const karta = document.createElement("div");
        karta.className = "taom";

        const nom = document.createElement("h3");
        nom.textContent = taom.nomi;

        const narx = document.createElement("p");
        narx.textContent = "Narxi: " + taom.narx + " so'm";

        const kategoriya = document.createElement("p");
        kategoriya.textContent =
            "Kategoriya: " + taom.kategoriya;

        const tugma = document.createElement("button");
        tugma.textContent = "O'chirish";
        tugma.className = "delete";

        tugma.addEventListener("click", () => {
            ochirish(taom.id);
        });

        karta.append(nom, narx, kategoriya, tugma);

        taomlarDiv.appendChild(karta);
    });
}

// Yangi taom qo'shish
document.getElementById("taomForm")
.addEventListener("submit", async function(e) {

    e.preventDefault();

    const yangiTaom = {
        nomi: document.getElementById("nomi").value.trim(),
        narx: Number(document.getElementById("narx").value),
        kategoriya_id: Number(
            document.getElementById("kategoriya").value
        )
    };

    try {

        const res = await fetch(API, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(yangiTaom)
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.xato || "Xatolik yuz berdi");
        }

        xabarChiqar("Taom muvaffaqiyatli qo'shildi!", "green");

        this.reset();

        yuklash();

    } catch (error) {

        xabarChiqar(error.message);
    }
});

// Taomni o'chirish
async function ochirish(id) {

    if (!confirm("Taomni o'chirishni tasdiqlaysizmi?")) {
        return;
    }

    try {

        const res = await fetch(API + "/" + id, {
            method: "DELETE"
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.xato);
        }

        xabarChiqar("Taom o'chirildi!", "green");

        yuklash();

    } catch (error) {

        xabarChiqar(error.message);
    }
}

// Qidiruv
document.getElementById("qidiruv")
.addEventListener("input", function() {

    yuklash(this.value);

});

// Sahifa ochilganda
yuklash();
