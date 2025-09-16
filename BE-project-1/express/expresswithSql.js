const express = require('express');
const mysql=require('mysql2');
const app = express();
app.use(express.json());
require('dotenv').config();

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: "company"        
});


app.get('/teams',(req,res)=>{
myquery=`SELECT teams.team_id, 
teams.name AS team_name,
user_id,
users.name AS user_name,
role
FROM teams 
LEFT JOIN users 
ON teams.team_id = users.team_id; `;
connection.query(myquery,(err,result)=>{
    if(err)
    {
    return res.status(500).json({ error: err.message });
    }
    res.json(result);
});
});


app.get('/users',(req,res)=>{
myquery=`SELECT * from users `;
connection.query(myquery,(err,result)=>{
    if(err)
    {
    return res.status(500).json({ error: err.message });
    }
    res.json(result);
});
});

app.get('/teams/:id',(req,res)=>{
    const team_id=req.params.id;
    myquery=`SELECT teams.team_id, 
    teams.name AS team_name,
    user_id,
    users.name AS user_name,
    role
    FROM teams 
    LEFT JOIN users 
    ON teams.team_id = users.team_id
    where teams.team_id=? ;`

    connection.query(myquery,[team_id],(err,result)=>{
        if(err)
        {
        return res.status(500).json({ error: err.message });
        }
        res.json(result);
    });
});


app.get('/users/:id',(req,res)=>{
    const user_id=req.params.id;
    const myquery=`SELECT users.user_id,
    users.name AS user_name,
    teams.team_id,
    teams.name AS team_name
    FROM users
    INNER JOIN teams
    ON users.team_id = teams.team_id
    where users.user_id=?;
    `;
    connection.query(myquery,[user_id],(err,result)=>{
    if(err)
    {
    return res.status(500).json({ error: err.message });
    }
    if (result.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(result);

    });

});

app.post('/teams/:id', (req, res) => {
  const team_id = req.params.id;
  const { name, role } = req.body; 

  const myquery = `
    INSERT INTO users (name, role, team_id)
    VALUES (?, ?, ?)
  `;

  connection.query(myquery, [name, role, team_id], (err, result) => {
    if (err) {
      console.error("Error inserting user:", err);
      return res.status(500).json({ error: "Database error" });
    }

    res.status(201).json({
      message: "User added successfully",
      userId: result.insertId,
      teamId: team_id
    });
  });
});


app.post('/teams',(req,res)=>{
  const {name, department_id} = req.body; 

  const myquery = `
    INSERT INTO teams (name,department_id)
    VALUES (?, ?)
  `;

  connection.query(myquery, [name,department_id], (err, result) => {
    if (err) {
      console.error("Error inserting team:", err);
      return res.status(500).json({ error: "Database error" });
    }

    res.status(201).json({
      message: "Team added successfully",
      teamId: result.insertId,
      team_name:name
    });
  });
});


app.delete('/users/:id',(req,res)=>{
  const user_id = req.params.id;
  const myquery=`DELETE FROM users
  where user_id=?;`;
  connection.query(myquery, [user_id], (err, result) => {
    if (err) {
      console.error("Error deleting user:", err);
      return res.status(500).json({ error: "Database error" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted successfully" });
  });

})

app.patch('/users/:id',(req,res)=>{
  const user_id = req.params.id;
  const {name} = req.body; 

  const myquery = `
    UPDATE users 
    SET name = ?
    WHERE user_id =?;`;

  connection.query(myquery, [name,user_id], (err, result) => {
    if (err) {
      console.error("Error updating user:", err);
      return res.status(500).json({ error: "Database error" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User updated successfully" });
  });
});

app.put('/users/:id',(req,res)=>{
  const user_id = req.params.id;
  const {name,role,team_id} = req.body; 

  const myquery = `
    UPDATE users 
    SET name = ?, role=?, team_id=?
    WHERE user_id = ?
  `;

  connection.query(myquery, [name,role,team_id,user_id], (err, result) => {
    if (err) {
      console.error("Error updating user:", err);
      return res.status(500).json({ error: "Database error" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User updated successfully" });
  });
});


connection.connect(error => {
    if (error){
        console.log("A error has been occurred "
            + "while connecting to database.");        
        throw error;
    }
    
    app.listen(3000, ()=>{
        console.log("Database connection is Ready and "
             + "Server is Listening on Port ", 3000);
    })
});