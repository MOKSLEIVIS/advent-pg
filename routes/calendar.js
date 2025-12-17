const express = require('express');
const { getAlldays, openDay, getDay } = require('../database');
const router = express.Router();

router.get('/', async (req, res) => {
    const resp = await getAlldays();

    if (resp === null) return res.status(404).json({ error: "No data found" });

    const map = resp.map((item, index) => ({
        day: new Date(item.date).getDate(),
        date: item.date,
        isAvailable: index + 1 <= new Date().getDate() ? true : false,
        isOpened: item.is_opened,
        tipPreview: item.tip_preview
    }));

    res.status(200).json({ data: map });
});

router.get('/:day', async (req, res) => {
    const day = req.params.day;

    if (new Date().getMonth() + 1 !== 12) return res.status(403).json({ error: "Forbidden" });

    if (day === null || day === undefined || !day) return res.status(403).json({ error: "Forbidden" });

    if (day <= 0 || day >= 25) return res.status(403).json({ error: "Forbidden" });

    if (day > new Date().getDate() + 1) return res.status(403).json({ error: "Forbidden" });

    const tip = await getDay(day);
    
    if (tip === null) return res.status(403).json({ error: "Forbidden" });

    if (!tip.is_opened) return res.status(403).json({ error: "Forbidden" });

    res.status(200).json({ data: { title: tip.title, text: tip.text } });
});

router.post('/:day/open/', async (req, res) => {
    const day = req.params.day;

    if (new Date().getMonth() + 1 !== 12) return res.status(403).json({ error: "Forbidden" });

    if (day === null || day === undefined || !day) return res.status(403).json({ error: "Forbidden" });

    if (day <= 0 || day >= 25) return res.status(403).json({ error: "Forbidden" });

    if (day > new Date().getDate() + 1) return res.status(403).json({ error: "Forbidden" });

    const resp = await openDay(day);

    if (resp === null) return res.status(404).json({ error: "Not found" });

    res.status(201).json({ data: resp });
});

module.exports = router;