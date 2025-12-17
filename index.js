const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const calendarRoute = require('./routes/calendar');
app.use('/api/calendar/', calendarRoute);

const adminRoute = require('./routes/admin');
app.use('/api/admin/', adminRoute);

app.listen(port, () => {
    console.log(`http://localhost:${port}`);
});