import express from 'express';

const app = express();


// Middlewares


app.listen(3000, (req, res) => {
    console.log("App is successfully running on port 3000");
})