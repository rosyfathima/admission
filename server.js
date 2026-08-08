const express = require("express");
const path = require("path");
const mysql = require("mysql2");

const app = express();
const PORT = process.env.PORT||3000;


// MySQL Connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 4000),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || "admission",
    ssl: { rejectUnauthorized: true }
});
db.connect((err)=>{

    if(err){
        console.log("MySQL Connection Error");
        console.log(err);
    }
    else{
        console.log("Connected to MySQL");
    }

});


// Middleware
app.use(express.urlencoded({extended:true}));
app.use(express.static(__dirname));


// Home Page
app.get("/",(req,res)=>{

    res.sendFile(path.join(__dirname,"index.html"));

});


// Admission Page
app.get("/admission",(req,res)=>{

    res.sendFile(path.join(__dirname,"admission.html"));

});


// Admin Page
app.get("/admin",(req,res)=>{

    res.sendFile(path.join(__dirname,"admin.html"));

});


// Get Students Data
app.get("/students",(req,res)=>{

    const sql = "SELECT * FROM admission";

    db.query(sql,(err,result)=>{

        if(err){

            console.log(err);
            res.send("Database Error");

        }
        else{

            res.json(result);

        }

    });

});


// Save Admission Data
app.post("/admission",(req,res)=>{


    const name = req.body.studentName;
    const phone = req.body.phone;


    const sql = 
    "INSERT INTO admission(name, phonenumber) VALUES(?,?)";


    db.query(sql,[name,phone],(err,result)=>{


        if(err){

            console.log(err);
            res.send("Database Error");

        }
        else{

            console.log("Data Saved");
            res.send("Admission Submitted Successfully");

        }


    });


});



// Server Start
app.listen(PORT,()=>{

    console.log(`Server running on port ${PORT}`);

});