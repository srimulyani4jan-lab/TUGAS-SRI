const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "sricantik41",
  database: "db_test"
});

db.connect((err) => {
  if (err) {
    console.log("😭 gagal konek");
    return;
  }

  console.log("🥰 konek MariaDB");

  // CREATE / INSERT
  db.query(
    "INSERT INTO users (nama, umur) VALUES (?, ?)",
    ["Bayi CRUD", 2],
    (err, hasil) => {
      if (err) {
        console.log("😭 gagal insert");
        console.log(err);
        return;
      }

      console.log("🎉 data masuk, id:", hasil.insertId);
    }
  );
});

