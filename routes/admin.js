const express = require('express');
const { insertDay, updateDay } = require('../database');
const router = express.Router();

router.post('/tips', async (req, res) => {
    const { date, title, text, tip_preview } = req.body;

    if (date === null || date === undefined || !date) return res.status(403).json({ error: "Forbidden" });
    if (title === null || title === undefined || !title) return res.status(403).json({ error: "Forbidden" });
    if (text === null || text === undefined || !text) return res.status(403).json({ error: "Forbidden" });
    if (tip_preview === null || tip_preview === undefined || !tip_preview) return res.status(403).json({ error: "Forbidden" });

    const resp = await insertDay(date, title, text, tip_preview);

    if (!resp) return res.status(500).json({ error: "Internal server error" });

    return res.status(201).json({ message: "ok" });
});

router.put('/tips/:id', async (req, res) => {
    const id = req.params.id;
    const { text, title, tip_preview } = req.body;

    if (id === null || id === undefined || !id) return res.status(403).json({ error: "Forbidden" });
    if (title === null || title === undefined || !title) return res.status(403).json({ error: "Forbidden" });
    if (text === null || text === undefined || !text) return res.status(403).json({ error: "Forbidden" });
    if (tip_preview === null || tip_preview === undefined || !tip_preview) return res.status(403).json({ error: "Forbidden" });

    const resp = await updateDay(id, text, title, tip_preview);

    if (!resp) return res.status(500).json({ error: "Internal server error" });

    return res.status(201).json({ message: "ok" });
});

function randomGenerator(length) {
    const choices = ["Snow", "Gloves", "Santa", "Cookies", "Winter", "Water", "Tree"];

    let final = [];

    for (let i = 0; i < length; i++) {
        final.push(choices[Math.floor(Math.random() * choices.length)]);
    }

    return final.join(" ");
}

router.post('/seed', async (req, res) => {
    for (let i = 0; i < 24; i++) {
        await insertDay(new Date(`${new Date().getFullYear()}-12-${i < 10 ? "0": ""}${i}T00:00:00Z`), randomGenerator(5), randomGenerator(15), randomGenerator(1));
    }

    res.status(201).json({ message: "ok" });
});

module.exports = router;