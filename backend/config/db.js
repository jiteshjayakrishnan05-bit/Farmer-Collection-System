const mysql = require("mysql2"); /* This gives Node.js the ability to talk to MySQL.*/
require("dotenv").config();/*This loads your .env file , instead of writing passwords directly into your code*/

const connection = mysql.createConnection({ /*This prepares a connection using the values from .env.*/
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

connection.connect((err) => {    /*This actually attempts to connect to MySQL.*/
    if (err) {
        console.error("Database Connection Failed!");
        console.error(err.message);
        return;
    }

    console.log("Connected to MySQL Database!");
});

module.exports = connection;