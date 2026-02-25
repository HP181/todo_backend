import express from 'express'; 
import cors from "cors";
import todoRoutes from "./routes/todos.js";
import dotenv from "dotenv";

dotenv.config({path: "./.env"});

const app = express();

app.use (cors());
app.use(express.json());

app.use("/todos", todoRoutes );

app.get("/", (req, res) => {
    res.send("Welcome to the Todo App API");
});


app. listen(5000, () =>{
    console.log("Server is listening on port 5000");


})
process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection:', reason);
});