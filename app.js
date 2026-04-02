const express = require("express");
const db = require("./config/db");

const app = express();
app.use(express.json());




app.post("/patients", (req, res) => {
    const { name, age, gender, phone, address } = req.body;

    const sql = "INSERT INTO patient (name, age, gender, phone, address) VALUES (?, ?, ?, ?, ?)";

    db.query(sql, [name, age, gender, phone, address], (err, result) => {
        if (err) return res.status(500).json(err);

        res.json({
            message: "Patient created successfully",
            id: result.insertId
        });
    });
});



app.get("/patients", (req, res) => {
    db.query("SELECT * FROM patient", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});



app.get("/patients/:id", (req, res) => {
    const sql = "SELECT * FROM patient WHERE id = ?";

    db.query(sql, [req.params.id], (err, results) => {
        if (err) return res.status(500).json(err);

        if (results.length === 0) {
            return res.status(404).json({ message: "Patient not found" });
        }

        res.json(results[0]);
    });
});


app.put("/patients/:id", (req, res) => {
    const { name, age, gender, phone, address } = req.body;

    const sql = `
        UPDATE patient 
        SET name=?, age=?, gender=?, phone=?, address=? 
        WHERE id=?
    `;

    db.query(sql, [name, age, gender, phone, address, req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);

        res.json({ message: "Patient updated successfully" });
    });
});


app.delete("/patients/:id", (req, res) => {
    const sql = "DELETE FROM patient WHERE id=?";

    db.query(sql, [req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);

        res.json({ message: "Patient deleted successfully" });
    });
});


app.post("/doctors", (req, res) => {
    const { name, specialization, phone, email, department_id } = req.body;

    const sql = `
        INSERT INTO doctor (name, specialization, phone, email, department_id)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [name, specialization, phone, email, department_id], (err, result) => {
        if (err) return res.status(500).json(err);

        res.json({
            message: "Doctor created successfully",
            id: result.insertId
        });
    });
});



app.get("/doctors", (req, res) => {
    db.query("SELECT * FROM doctor", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});


app.get("/doctors/:id", (req, res) => {
    const sql = "SELECT * FROM doctor WHERE id=?";

    db.query(sql, [req.params.id], (err, results) => {
        if (err) return res.status(500).json(err);

        if (results.length === 0) {
            return res.status(404).json({ message: "Doctor not found" });
        }

        res.json(results[0]);
    });
});



app.put("/doctors/:id", (req, res) => {
    const { name, specialization, phone, email, department_id } = req.body;

    const sql = `
        UPDATE doctor 
        SET name=?, specialization=?, phone=?, email=?, department_id=? 
        WHERE id=?
    `;

    db.query(sql, [name, specialization, phone, email, department_id, req.params.id], (err) => {
        if (err) return res.status(500).json(err);

        res.json({ message: "Doctor updated successfully" });
    });
});



app.delete("/doctors/:id", (req, res) => {
    const sql = "DELETE FROM doctor WHERE id=?";

    db.query(sql, [req.params.id], (err) => {
        if (err) return res.status(500).json(err);

        res.json({ message: "Doctor deleted successfully" });
    });
});



app.listen(3000, () => {
    console.log("Server running on port 3000");
});