import mysql from "mysql2/promise";

export const db = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '130207',
    database: 'shopping_cart2'
});