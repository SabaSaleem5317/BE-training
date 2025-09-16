const express = require("express");
const {sequelize}= require("./models"); 
const userRoutes = require("./routes/userRoutes");
const teamRoutes = require("./routes/teamRoutes");

const app=express();
app.use(express.json());
app.use("/users",userRoutes);
app.use("/teams",teamRoutes);

sequelize.authenticate()
 .then(() => {
    console.log('Database connected...');
    //return sequelize.sync({force:true});
})
.catch(err => {
    console.log('Error: ' + err);
});

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});