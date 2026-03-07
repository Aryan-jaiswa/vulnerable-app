const mysql = require("mysql");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "users"
});

function getUser(id) {

  // ❌ SQL INJECTION VULNERABILITY
  const query = "SELECT * FROM users WHERE id=" + id;

  return connection.query(query);
}

module.exports = { getUser };