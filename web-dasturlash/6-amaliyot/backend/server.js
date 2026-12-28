
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// 1. Barcha taomlarni olish va qidirish
app.get("/api/taomlar", async (req, res) => {
    try {
        const q = `%${req.query.q || ""}%`;

        const [rows] = await db.execute(
            `SELECT
                t.id,
                t.nomi,
                t.narx,
                t.mavjud,
                k.nomi AS kategoriya
             FROM taomlar t
             LEFT JOIN kategoriyalar k
             ON t.kategoriya_id = k.id
             WHERE t.nomi LIKE ?
             ORDER BY t.id`,
            [q]
        );

        res.status(200).json(rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            xato: "Server xatosi"
        });
    }
});

// 2. ID bo'yicha bitta taomni olish
app.get("/api/taomlar/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                xato: "ID noto'g'ri"
            });
        }

        const [rows] = await db.execute(
            `SELECT t.*, k.nomi AS kategoriya
             FROM taomlar t
             LEFT JOIN kategoriyalar k
             ON t.kategoriya_id = k.id
             WHERE t.id = ?`,
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                xato: "Taom topilmadi"
            });
        }

        res.status(200).json(rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            xato: "Server xatosi"
        });
    }
});

// 3. Yangi taom qo'shish
app.post("/api/taomlar", async (req, res) => {
    try {
        const { nomi, narx, kategoriya_id } = req.body;

        if (
            typeof nomi !== "string" ||
            !nomi.trim() ||
            !Number.isFinite(narx) ||
            narx <= 0 ||
            !Number.isInteger(kategoriya_id) ||
            kategoriya_id <= 0
        ) {
            return res.status(400).json({
                xato: "Ma'lumotlarni to'g'ri kiriting"
            });
        }

        const [result] = await db.execute(
            `INSERT INTO taomlar
             (nomi, narx, kategoriya_id)
             VALUES (?, ?, ?)`,
            [nomi.trim(), narx, kategoriya_id]
        );

        res.status(201).json({
            xabar: "Taom qo'shildi",
            id: result.insertId
        });

    } catch (error) {
        console.error(error);

        if (error.code === "ER_NO_REFERENCED_ROW_2") {
            return res.status(400).json({
                xato: "Bunday kategoriya mavjud emas"
            });
        }

        res.status(500).json({
            xato: "Server xatosi"
        });
    }
});

// 4. Taomni yangilash
app.put("/api/taomlar/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { nomi, narx, kategoriya_id } = req.body;

        if (
            !Number.isInteger(id) || id <= 0 ||
            typeof nomi !== "string" || !nomi.trim() ||
            !Number.isFinite(narx) || narx <= 0 ||
            !Number.isInteger(kategoriya_id) ||
            kategoriya_id <= 0
        ) {
            return res.status(400).json({
                xato: "Ma'lumotlarni to'g'ri kiriting"
            });
        }

        const [result] = await db.execute(
            `UPDATE taomlar
             SET nomi = ?,
                 narx = ?,
                 kategoriya_id = ?
             WHERE id = ?`,
            [nomi.trim(), narx, kategoriya_id, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                xato: "Taom topilmadi"
            });
        }

        res.status(200).json({
            xabar: "Taom yangilandi"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            xato: "Server xatosi"
        });
    }
});

// 5. Taomni o'chirish
app.delete("/api/taomlar/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                xato: "ID noto'g'ri"
            });
        }

        const [result] = await db.execute(
            "DELETE FROM taomlar WHERE id = ?",
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                xato: "Taom topilmadi"
            });
        }

        res.status(200).json({
            xabar: "Taom o'chirildi"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            xato: "Server xatosi"
        });
    }
});

// Serverni ishga tushirish
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server ishga tushdi: http://localhost:${PORT}`);
});
