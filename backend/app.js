const express = require('express');
const cors = require('cors');
const db = require('./db');
const app = express();
app.use(cors());
app.use(express.json());

//them
app.post('/products',(req, res) => {
    db.query(
        "INSERT INTO products(name, price) VALUES (?,?)",
        [req.body.name, req.body.price],
        () => res.send("them thanh cong")
    );
});

//sua
app.put('/products/:id',(req, res) =>{
    db.query(
        "UPDATE products SET name=?, price=? WHERE id=?",
        [req.body.name, req.body.price, req.params.id],
        () => res.send("sua thanh cong")
    );
});

//xoa
app.delete('/products/:id',(req, res) =>{
    db.query(
        "DELETE FROM products WHERE id=?",
        [req.params.id],
        () => res.send("xoa thanh cong")
    );
});

// lay du lieu
app.get('/products',(req,res) =>{
    db.query("SELECT * FROM products", (err,data) =>{
        if(err) return res.status(500).send('err');
        res.json(data);
    });
});
app.listen(3000, () => {
    console.log("server chay tai http://localhost:3000"); 
});