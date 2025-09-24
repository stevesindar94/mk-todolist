const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
const port = 3001;  // kamu bisa pilih port, misalnya 3001

app.use(cors());
app.use(express.json());  // agar bisa membaca body JSON dari request

// konfigurasi koneksi ke MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',        // isi sesuai password MySQL kamu
  database: 'todo_db'
});

db.connect((err) => {
  if (err) {
    console.error('Error connect ke database:', err);
  } else {
    console.log('Database tersambung!');
  }
});

// contoh API
app.get('/todos', (req, res) => {
  db.query('SELECT * FROM todos', (err, results) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json(results);
    }
  });
});

app.post('/todos', (req, res) => {
  const { title } = req.body;
  db.query('INSERT INTO todos (title) VALUES (?)', [title], (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json({ id: result.insertId, title });
    }
  });
});

// bisa juga update, delete nanti

app.listen(port, () => {
  console.log(`Server backend berjalan di http://localhost:${port}`);
});
