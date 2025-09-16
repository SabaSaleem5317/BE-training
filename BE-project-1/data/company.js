const company={
    name: "Intech Process Automation",
    manager: {
        name: "Sheraz",
        experience: 10,
        email: "sheraz@intechww.com"
    },
    teams:[
        {
            id:1,
            name: "Cynable",
            users:[
                {id:1, name:"Hooria", role:"Associate Software Engineer" },
                {id:2, name:"Ahmed", role:"Senior Developer" },
                {id:3, name:"Ayesha", role:"Software Engineer" }
            ]

        },
        {
            id:2,
            name: "Empower Gpt",
            users:[
                {id:1, name:"Rida", role:"Associate Software Engineer" },
                {id:2, name:"Sana", role:"Senior Developer" },
                {id:3, name:"Zainab", role:"Software Engineer" }
            ]

        }
    ]
}
module.exports=company;