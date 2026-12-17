const express = require('express'); 
const cors = require('cors'); 
const { db }= require('./db'); 

const app = express();
const PORT = 5000;  

app.use(cors());
app.use(express.json()); 

app.get('/', (req, res) => {
    res.json({"Message": "Hello World"})
}) 

app.get('/rfis', async (req, res) => { 
    try {
        const result = await db.query("SELECT * FROM rfis"); 
        res.status(200).json(result.rows) 
    } catch (error) {
        console.log(error) 
        res.status(500).json({ error: 'FAILED TO LOAD'}) 
    }
}) 
app.post("/api/rfi", async (req, res) => {
    const { rfiNo, chainage1, chainage2, side, layer, date } = req.body; 
    try {
        const result = await db.query("INSERT INTO rfis(request_number, first_chainage, second_chainage, side, layer, date) VALUES($1,$2,$3, $4, $5, $6) RETURNING *", [rfiNo, chainage1, chainage2, side, layer, date])  

        res.status(201).json(result.rows[0]); 
    } catch(error) {
        console.error(error); 
    }
}) 

app.delete('/api/rfi', async (req, res) => {
    try {
    const result = await db.query("DELETE FROM rfis WHERE request_number = $1 RETURNING *", [req.body.id]); 
    res.status(201).json(result.rows[0]) 
    } catch (error) {
        console.log(error); 
        res.status(500).json({error: 'COULD NOT DELETE' }) 
    }
})

app.listen(PORT, () => {
    console.log(`\n---SERVER IS  RUNNING AT ${PORT}---`)
}); 