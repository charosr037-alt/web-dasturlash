
const API = "http://localhost:3000/api/taomlar";

const taomlarDiv = document.getElementById("taomlar");
const xabar = document.getElementById("xabar");

// Taomlarni serverdan olish
async function yuklash(q = "") {

    try {

        const res = await fetch(
            API + "?q=" + encodeURIComponent(q)
        );

        if (!res.ok) {
            throw new Error("Ma'lumot olishda xatolik!");
        }

        const data = await res.json();

        chiqar(data);

        xabar.textContent = "";

    } catch (xato) {

        taomlarDiv.innerHTML = "";
        xabar.textContent =
            "Server bilan bog'lanib bo'lmadi!";

    }
}

// Taomlarni ekranga chiqarish
function chiqar(data) {

    taomlarDiv.innerHTML = "";

    if (data.length === 0) {
        taomlarDiv.textContent = "Taom topilmadi!";
        return;
    }

    data.forEach(taom => {

        taomlarDiv.innerHTML += `
            <div class="taom">

                <h3>${taom.nomi}</h3>

                <p>Narxi: ${taom.narx} so'm</p>

                <p>Kategoriya: ${taom.kategoriya}</p>

                <button class="delete"
                    onclick="ochirish(${taom.id})">
                    O'chirish
                </button>

            </div>
        `;
    });
}

// Yangi taom qo'shish
document.getElementById("taomForm")
.addEventListener("submit", async function(e) {

    e.preventDefault();

    const yangiTaom = {

        nomi: document.getElementById("nomi").value,

        narx: Number(document.getElementById("narx").value),

        kategoriya:
            document.getElementById("kategoriya").value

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
            throw new Error(data.xato || "Xatolik yuz berdi!");
        }

        xabar.style.color = "green";
        xabar.textContent = "Taom qo'shildi!";

        this.reset();

        yuklash();

    } catch (xato) {

        xabar.style.color = "red";
        xabar.textContent = xato.message;

    }

});

// Taomni o'chirish
async function ochirish(id) {

    const tasdiq = confirm(
        "Ushbu taomni o'chirmoqchimisiz?"
    );

    if (!tasdiq) return;

    try {

        const res = await fetch(API + "/" + id, {
            method: "DELETE"
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.xato);
        }

        xabar.style.color = "green";
        xabar.textContent = data.xabar;

        yuklash();

    } catch (xato) {

        xabar.style.color = "red";
        xabar.textContent = xato.message;

    }
}

// Qidiruv
document.getElementById("qidiruv")
.addEventListener("input", function() {

    yuklash(this.value);

});

// Sahifa ochilganda ma'lumotlarni olish
yuklash();
