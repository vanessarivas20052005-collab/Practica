const mysql = require('mysql2');

const conexion = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Vanezza1234%@',
    database: 'Tienda'
});

conexion.connect((err)=>{
    if(err){
        console.log(err);
    }else{
        console.log("Base conectada");
    }
});

module.exports = conexion;