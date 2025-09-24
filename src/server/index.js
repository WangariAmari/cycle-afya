const express = require('express');
const bodyParser = require('body-parser');
const { getPhaseForDate } = require('./services/cycle');
const { sendEmail } = require('./services/notify');


const app = express();
app.use(bodyParser.json());


app.post('/api/logs', async (req, res) => {
const { userId, date, appetite, energy, notes } = req.body;
// TODO: insert into DB using Prisma
res.json({ ok: true });
});


app.post('/api/cycle/period', async (req, res) => {
const { userId, periodStart } = req.body;
// TODO: update user.lastPeriodStart
res.json({ ok: true });
});


app.get('/api/recs/weekly', async (req, res) => {
const { userId } = req.query;
// TODO: compute phase and assemble recs
const phase = getPhaseForDate(new Date(), new Date('2025-09-01'), 28);
res.json({ phase, message: "Weekly recommendation placeholder" });
});


app.listen(4000, () => console.log('Server running on http://localhost:4000'));