
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

const fayl = path.join(__dirname, "data.json");

// Ma'lumotlarni o'qish
function oqi() {
    return JSON.parse(fs.readFileSync(fayl, "utf8"));
}

// Ma'lumotlarni saqlash
function yoz(data) {
    fs.writeFileSync(fayl, JSON.stringify(data, null, 2));
}

// 1. Barcha taomlarni olish va qidirish
app.get("/api/taomlar", (req, res) => {

    let data = oqi();

    const q = (req.query.q || "").toLowerCase();

    if (q) {
        data = data.filter(x =>
            x.nomi.toLowerCase().includes(q)
        );
    }

    res.status(200).json(data);
});

// 2. ID orqali bitta taomni olish
app.get("/api/taomlar/:id", (req, res) => {

    const id = Number(req.params.id);

    const taom = oqi().find(x => x.id === id);

    if (!taom) {
        return res.status(404).json({
            xato: "Taom topilmadi!"
        });
    }

    res.status(200).json(taom);
});

// 3. Yangi taom qo'shish
app.post("/api/taomlar", (req, res) => {

    const { nomi, narx, kategoriya } = req.body;

    if (
        typeof nomi !== "string" ||
        !nomi.trim() ||
        typeof kategoriya !== "string" ||
        !kategoriya.trim() ||
        typeof narx !== "number" ||
        !Number.isFinite(narx) ||
        narx <= 0
    ) {
        return res.status(400).json({
            xato: "Nomi, kategoriya va musbat narx kiriting!"
        });
    }

    const data = oqi();

    const yangi = {
        id: data.length
            ? Math.max(...data.map(x => x.id)) + 1
            : 1,
        nomi: nomi.trim(),
        narx: narx,
        kategoriya: kategoriya.trim()
    };

    data.push(yangi);

    yoz(data);

    res.status(201).json(yangi);
});

// 4. Taomni o'zgartirish
app.put("/api/taomlar/:id", (req, res) => {

    const id = Number(req.params.id);

    const { nomi, narx, kategoriya } = req.body;

    if (
        !Number.isInteger(id) ||
        typeof nomi !== "string" ||
        !nomi.trim() ||
        typeof kategoriya !== "string" ||
        !kategoriya.trim() ||
        typeof narx !== "number" ||
        !Number.isFinite(narx) ||
        narx <= 0
    ) {
        return res.status(400).json({
            xato: "Ma'lumotlarni to'g'ri kiriting!"
        });
    }

    const data = oqi();

    const index = data.findIndex(x => x.id === id);

    if (index === -1) {
        return res.status(404).json({
            xato: "Taom topilmadi!"
        });
    }

    data[index] = {
        id,
        nomi: nomi.trim(),
        narx,
        kategoriya: kategoriya.trim()
    };

    yoz(data);

    res.status(200).json(data[index]);
});

// 5. Taomni o'chirish
app.delete("/api/taomlar/:id", (req, res) => {

    const id = Number(req.params.id);

    const data = oqi();

    const yangiData = data.filter(x => x.id !== id);

    if (yangiData.length === data.length) {
        return res.status(404).json({
            xato: "Taom topilmadi!"
        });
    }

    yoz(yangiData);

    res.status(200).json({
        xabar: "Taom muvaffaqiyatli o'chirildi!"
    });
});

// Serverni ishga tushirish
app.listen(3000, () => {
    console.log("Server ishga tushdi!");
    console.log("http://localhost:3000");
});
