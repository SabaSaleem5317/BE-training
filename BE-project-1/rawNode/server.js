const http =require("http");
let company=require("../data/company");

function deepCopy(originalObject){
  if(originalObject===Null || typeof originalObject!=="object")
  {
     return originalObject;
  }
  if(Array.isArray(originalObject)){
    
  }
  const clonedObject = {};
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      copy[key] = deepCopy(obj[key]);
    }
  }
  return clonedObject;

}
const initialCompany=deepCopy(company);

function parseBody(req) {
  return new Promise((resolve) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        resolve({});
      }
    });
  });
}


const handlers = {
  getTeams: (req, res) => {
    res.end(JSON.stringify(company.teams.map((t) => t.name)));
  },

  getUsers: (req, res) => {
    res.end(JSON.stringify(company.teams.flatMap((t) => t.users)));
  },

  getUsersByTeam: (req, res, params) => {
    const team = company.teams.find((t) => t.id === parseInt(params.id));
    if (!team) {
      res.statusCode = 404;
      return res.end(JSON.stringify({ message: "Team not found" }));
    }
    res.end(JSON.stringify(team.users));
  },
 
  addUserToTeam: async (req, res, params) => { 
    const team = company.teams.find((t) => t.id === parseInt(params.id));
     if (!team) { 
        res.statusCode = 404; 
        return res.end(JSON.stringify({ message: "Team not found" }));
     } 
     const newUser = await parseBody(req);
       team.users.push(newUser);
        res.statusCode = 201;
         res.end(JSON.stringify(newUser)); 
      },
    

   addTeam: async (req,res) =>{ 
    const body= await parseBody(req);
    if (!body.name || !body.id) {
    res.statusCode = 400;
    return res.end(JSON.stringify({ message: "Team name and id is required" }));
    }
    const newTeam = {
      id: body.id,
      name: body.name,
      users: Array.isArray(body.users) ? body.users : []  
    };
    company.teams.push(newTeam);
    res.statusCode=201;
    res.end(JSON.stringify(newTeam))

   },
  

   updateUser: async (req, res, params) => {
  const team = company.teams.find(t => t.id === parseInt(params.teamId));
  if (!team) {
    res.statusCode = 404;
    return res.end(JSON.stringify({ message: "Team not found" }));
  }
  const user = team.users.find(u => u.id === parseInt(params.userId));
  if (!user) {
    res.statusCode = 404;
    return res.end(JSON.stringify({ message: "User not found in this team" }));
  }

  const updates = await parseBody(req);
  Object.assign(user, updates);
  res.end(JSON.stringify(user));
   },

  deleteUser: (req, res, params) => {
    const team=company.teams.find(t=> t.id===parseInt(params.teamId));
    if (!team) {
    res.statusCode = 404;
    return res.end(JSON.stringify({ message: "Team not found" }));
  }
    const index = team.users.findIndex((u) => u.id === parseInt(params.userId));
      if (index !== -1) {
        const removed = team.users.splice(index, 1)[0];
        return res.end(JSON.stringify({ message: "Deleted", user: removed }));
      }
    res.statusCode = 404;
    res.end(JSON.stringify({ message: "User not found" }));
},

resetCompany:(res)=>{
  company = JSON.parse(JSON.stringify(initialCompany));
  res.statusCode = 200;
  res.end(JSON.stringify({ message: "Company reset successful" }));
},

reRequire:(res)=>{
  delete require.cache[require.resolve("./company")];
  company=require("../data/company");
  res.statusCode = 200;
  res.end(JSON.stringify({ message: "Company reset successful" }));
}
};


const routes = [
  { method: "GET", path: /^\/teams$/, handler: handlers.getTeams },
  { method: "GET", path: /^\/users$/, handler: handlers.getUsers },
  { method: "GET", path: /^\/teams\/(?<id>\d+)\/users$/, handler: handlers.getUsersByTeam },
  { method: "POST", path: /^\/teams\/(?<id>\d+)\/users$/, handler: handlers.addUserToTeam },
  { method: "POST", path: /^\/teams$/, handler: handlers.addTeam },
  { method: "PUT", path: /^\/teams\/(?<teamId>\d+)\/users\/(?<userId>\d+)$/, handler: handlers.updateUser },
  { method: "DELETE", path: /^\/teams\/(?<teamId>\d+)\/users\/(?<userId>\d+)$/, handler: handlers.deleteUser },
  { method: "POST", path: /^\/reset$/, handler: handlers.resetCompany },
  {method: "POST", path: /^\/reRequire$/, handler: handlers.reRequire }
];


function router(req, res) {
  res.setHeader("Content-Type", "application/json");

  for (let route of routes) {
    if (req.method === route.method) {
      const match = req.url.match(route.path);
      if (match) {
        const params = match.groups || {};
        return route.handler(req, res, params);
      }
    }
  }

  res.statusCode = 404;
  res.end(JSON.stringify({ message: "Not Found" }));
}


const server = http.createServer(router);
server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});