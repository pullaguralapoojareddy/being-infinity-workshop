const express = require("express")
const app = express()
const port = process.env.PORT || 3000;

app.use(express.static("frontend"));

const users = [
    {
        "id": 1,
        name: "John Doe",
        gender: "Male",
        image: "john.png"
    },
    {
        "id": 2,
        name: "Jane",
        gender: "Female",
        image: "jane.png"
    }
]

app.get("/api/users", function(req, res) {
    res.status(200).json(users);
});

app.listen(port, function() {
    console.log("Server is running on http://localhost:"+port)
})