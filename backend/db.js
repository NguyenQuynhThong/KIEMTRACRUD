const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'keishy89Aa@0335060370',
    database: 'testdb',
});

db.connect(err => {
    if (err) {
        console.log(' Lỗi kết nối DB');
    }else{
        console.log('Kết nối DB thành công');
    }
});
module.exports = db;