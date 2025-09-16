const express = require('express');
const app = express();
const company=require("../data/company");
app.use(express.json());

function findClosestMatch(input, items, key = "name") {
  let match = [];
  const minPercent = 0.5;
  const query = input.toLowerCase();

  for (const item of items) {
    const value = item[key].toLowerCase();

    let longest = 0;
    for (let i = 0; i < query.length; i++) {
      for (let j = i + 1; j <= query.length; j++) {
        const sub = query.slice(i, j);
        if (value.includes(sub)) {
          longest = Math.max(longest, sub.length);
        }
      }
    }

    const percent = longest / query.length;                                                                 

    if (percent >= minPercent) {
      match.push(item);
    }
  }

  return match;
}

app.get('/teams',(req,res)=>{
res.send(JSON.stringify(company.teams,null,2));
});

app.get('/users',(req,res)=>{
res.send(JSON.stringify(company.teams.flatMap((t) => t.users)));
});

app.get('/teams/:id',(req,res)=>{
const team = company.teams.find((t) => t.id === parseInt(req.params.id));
    if (!team) {
      res.statusCode = 404;
      return res.send(JSON.stringify({ message: "Team not found" }));
    }
    res.send(JSON.stringify(team,null,2));
});


app.get('/users/:name',async (req,res)=>{
  if(req.params.name)
 {
    try
    {
        const response =await fetch('http://localhost:3000/users');
        const allUsers=await response.json();
        const foundUsers=findClosestMatch(req.params.name,allUsers);
        if (foundUsers.length>0) 
        {
           const data=[];
           for(const user of foundUsers)
            {
            const foundTeam = company.teams.find((t) => t.users.some((u) => u.name === user.name) );
                data.push({name: `User '${user.name}' belongs to Team '${foundTeam.name}' ( Team ID: ${foundTeam.id})`});
            }
           res.send(JSON.stringify({data}))
        }
        else{
         res.send(JSON.stringify({ message: "user not found" }));
        }
    }

    catch (error) 
       {
        console.error('Error fetching data:', error);
        res.status(500).send('Error fetching data');
       }
}

 else
  {
    res.send(JSON.stringify({ message: "req parameters not found" }));   
  }

});

app.post('/teams/:id',(req,res)=>{
    const team= company.teams.find((t)=>
        t.id===parseInt(req.params.id));
    if(!team){
    return res.send(JSON.stringify({ message: "Team not found" }));                                     
    }
    const newUser=req.body;
    team.users.push(newUser);
    res.end(JSON.stringify(newUser));
   
});


app.post('/teams',(req,res)=>{
    if(req.body)
    {
    const newTeam=req.body;
    company.teams.push(newTeam);
    res.statusCode=201;
    res.send(JSON.stringify(newTeam));
    }
    else{
    res.send(JSON.stringify({ message: "Team not found" }));   
    }

});


app.patch('/teams/:teamid/users/:userid',(req,res)=>{
  const team=company.teams.find((t)=>t.id==parseInt(req.params.teamid));
  if(team){
   const user=team.users.find((u)=>u.id==parseInt(req.params.userid));
   if(user){
    const updates=req.body;
    Object.assign(user, updates);
    res.send(JSON.stringify(user))
   }
   else{
    res.send(JSON.stringify({ message: "User not found" }));   
   }
  }
  else{
    res.send(JSON.stringify({ message: "Team not found" }));   
  }
});

app.delete('/teams/:teamid/users/:userid',(req,res)=>{
  const team=company.teams.find(t=> t.id===parseInt(req.params.teamid));
    if (!team) {
    res.statusCode = 404;
    return res.end(JSON.stringify({ message: "Team not found" }));
    }
    const index = team.users.findIndex((u) => u.id === parseInt(req.params.userid));
      if (index !== -1) {
        const removed = team.users.splice(index, 1)[0];
        return res.end(JSON.stringify({ message: "Deleted", user: removed }));
      }
    res.statusCode = 404;
    res.end(JSON.stringify({ message: "User not found" }));
})

app.listen(3000,()=>{
console.log("Server running on port 3000");
});


