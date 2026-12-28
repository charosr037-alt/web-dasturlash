
async function qidir() {

    const nom = document.getElementById("davlat").value.trim();
    const holat = document.getElementById("holat");
    const natija = document.getElementById("natija");
    const tugma = document.getElementById("qidirBtn");

    if (!nom) {
        holat.textContent = "Davlat nomini kiriting!";
        return;
    }

    tugma.disabled = true;
    natija.innerHTML = "";
    holat.textContent = "Yuklanmoqda...";

    try {
        const res = await fetch(
            `https://restcountries.com/v3.1/name/${encodeURIComponent(nom)}`
        );

        if (!res.ok) {
            throw new Error("Davlat topilmadi!");
        }

        const data = await res.json();

        natija.innerHTML = "";

        data.forEach(davlat => {

            const valyuta = Object.values(
                davlat.currencies || {}
            ).map(v => v.name).join(", ");

            natija.innerHTML += `
                <div style="background:#eee;padding:15px;margin:10px;">
                    <h3>${davlat.name.common}</h3>
                    <p>Poytaxt: ${davlat.capital?.[0] || "Mavjud emas"}</p>
                    <p>Hudud: ${davlat.region}</p>
                    <p>Aholisi: ${davlat.population}</p>
                    <p>Valyutasi: ${valyuta || "Mavjud emas"}</p>
                </div>
            `;
        });

        holat.textContent = "Ma'lumot topildi!";

    } catch (xato) {

        holat.textContent = "Xatolik: " + xato.message;

    } finally {

        tugma.disabled = false;

    }
}
