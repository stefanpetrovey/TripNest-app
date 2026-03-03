const express = require('express');
const app = express();
const PORT = 3002;
const cors = require('cors');

app.use(express.json());
app.use(cors());
// app.use("/uploads", express.static("uploads"));

const db = require('./models');

const roomsRouter = require("./routes/Rooms");
app.use("/rooms", roomsRouter);

// app.get('/', async (req, res) => {
//   try {
//     const result = await pool.query('SELECT NOW()');
//     res.json(result.rows[0]);
//   } catch (err) {
//     console.error('PostgreSQL connection error:', err);
//     res.status(500).send(err.message); // show exact error
//   }
// });

db.sequelize.sync().then(() => {
    app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    });
});