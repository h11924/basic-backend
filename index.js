const express = require("express");//importing express
const users = require("./MOCK_DATA.json");//taking the data from other file 

const app = express(); //this creates the actual server object 
const PORT = 8000;//this is the port which we are using

// Routes
app.get("/users", (req, res) => { //so here we made a route named as users 
    const html = `
    <ul>
        ${users.map((user) => `<li>${user.first_name}</li>`).join("")}
        //looks for all the users and creates a string for each user and string 
    </ul>
    `;
    res.send(html);//this is the responce and sends its back
});

// REST API
app.get("/api/users", (req, res) => {//this link gives all the users data in json format
    return res.json(users);
});

app
    .route("/api/users/:id")//here this id means it is a dynamic thing it can be any number as /api/user//5
    //without this dynamic property we would have to write all the ids manuallly 
    .get((req, res) => {
        const id = Number(req.params.id);//this req.params holds all the users 
        const user = users.find((user) => user.id === id);//we are searching for a specific id and if that is found 
        return res.json(user);//return the id which matches 
    })
    .patch((req, res) => {//patch means updating the filed 
        // TODO: Edit the user with id
        return res.json({ status: "pending" });
    })
    .delete((req, res) => {
        // TODO: Delete the user with id
        return res.json({ status: "pending" });
    });

app.post("/api/users", (req, res) => {//post means create 
    // TODO: Create new user
    return res.json({ status: "pending" });
});

app.listen(PORT, () => console.log(`Server Started at PORT:${PORT}`));
//this is what makes the project run and ignites it 
