const fs = require("fs");
const path = require("path");
const readline = require("readline");


const dataFile = path.join(__dirname, "../data/data.json");

function readData() {
  return JSON.parse(fs.readFileSync(dataFile, "utf-8"));
}

function writeData(data) {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}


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
    console.log(value, percent);

    if (percent >= minPercent) {
      match.push(item);
    }
  }

  return match;
}
 
 
(async function main() {
  while (true) {
    console.log("\n--- Main Menu ---");
    console.log("1. Get Data");
    console.log("2. Post Data");
    console.log("3. Quit");

    const choice = await ask("Select option 1, 2 or 3: ");

    if (choice === "1") {
      let exit= true;
      while(exit)
      {

      console.log("\n--- Get Menu ---");
      console.log("1. Get all Users");
      console.log("2. Get all Teams");
      console.log("3. Get all Teams with Details");
      console.log("4. Get specific team Users");
      console.log("5. Get team by User");
      console.log("6. Back to Main Menu");

      const company = readData();
      const allUsers = company.teams.flatMap((t) => t.users);
 
      
      const getOption = await ask("Select option 1-6: ");
      switch (getOption) {
        case "1":
          console.log(company.teams.flatMap((t) => t.users));
          break;
        case "2":
          console.log(company.teams.map((t) => t.name));
          break;
        case "3":
          console.log(JSON.stringify(company.teams, null, 2));
          break;
        case "4":
          const teamName = await ask("Enter team name: ");
         const teams=findClosestMatch(teamName,company.teams,"name");
         if (teams.length>0) {
            for(const team of  teams){
            console.log(`\nUsers in team ${team.name}:`);
            console.log(team.users);}
            } 
         else {
            console.log(`\nTeam '${teamName}' not found.`);
            }
          break;

        case "5":
          const userName = await ask("Enter user name: ");
          const foundUsers=findClosestMatch(userName,allUsers);
          if (foundUsers.length>0) 
         {  for(const user of foundUsers){
            const foundTeam = company.teams.find((t) =>
            t.users.some((u) => u.name === user.name)
            );
          console.log(`\nUser '${user.name}' belongs to Team '${foundTeam.name}' ( Team ID: ${foundTeam.id})`); 
        }
         } 
         else
         {
            console.log(`\nUser not found in any team.`);
        }
          break;
        case "6":
          exit=false; 
      }
    }
 } 
 else if (choice === "2") 
{
     
      while (true) 
    {
        const company = readData();
        console.log("\n--- Post Menu ---");
        console.log("1. Add Team");
        console.log("2. Add User to Existing Team");
        console.log("3. Back to Main Menu");

        const postOption = await ask("Select option 1-3: ");

        if (postOption === "1") 
        {
          const newTeamName = await ask("Enter new team name: ");
          const newTeam = {
            id: company.teams.length + 1,
            name: newTeamName,
            users: [],
          };
          company.teams.push(newTeam);
          writeData(company);
          console.log(`Team '${newTeamName}' added.`);

          while(true)
          {
          console.log("\n1. Add user in this team");
          console.log("2. Back to Post Menu");
          const addUserChoice = await ask("Select option 1 or 2: ");

          if (addUserChoice === "1") {
            const userName = await ask("Enter new user name: ");
            const userRole = await ask("Enter user role: ");
            const newUser = {
              id: newTeam.users.length + 1,
              name: userName,
              role: userRole,
            };
            newTeam.users.push(newUser);
            writeData(company);
            console.log(`User '${userName}' added to team '${newTeam.name}'`);
          }
          else{
            break;
          }
        } 
      }
        else if (postOption === "2") 
        {
          const teamName = await ask("Enter the team name: ");
         const team=findClosestMatch(teamName,company.teams,"name");
         if (team) 
            {
            const userName = await ask("Enter new user name: ");
            const userRole = await ask("Enter user role: ");
            const newUser = {
              id: team.users.length + 1,
              name: userName,
              role: userRole,
            };
            team.users.push(newUser);
            writeData(company);
            console.log(
              `User '${userName}' added to team '${team.name}'`
            );
            } 
         else {
            console.log(`\nTeam '${teamName}' not found.`);
            }
        } 
        
        else if (postOption === "3") 
        {
          break; 
        } 
        else 
        {
          console.log("Invalid option.");
        }
    }
  } 
    
  else if (choice === "3") 
    {
      console.log("Exiting...");
      rl.close();
      break;
    } 
    else 
    {
      console.log("Invalid main option.");
    }
  }
})();


