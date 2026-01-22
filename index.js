const express = require('express')
const {sum, subtract, multiply, divide} = require("./calculatorLogic")

const app = express();

app.use(express.json());

app.get('/sum/:firstPar/:secondPar', (req, res) => {
    const num1 = parseInt(req.params.firstPar);
    const num2 = parseInt(req.params.secondPar);

    res.status(200).json({
        "output" : `${sum(num1, num2)}`
    })
})

app.get('/subtract/:firstPar/:secondPar', (req, res) =>{
    const num1 = req.params.firstPar;
    const num2 = req.params.secondPar;

    res.status(200).json({
        "output" : `${subtract(num1, num2)}`
    })
})

app.get('/multiply', (req, res) => {
    const num1 = req.query.a;
    const num2 = req.query.b;

    res.status(200).json({
        "output" : `${multiply(num1, num2)}`
    })
})

app.get('/divide', (req, res) => {
    const num1 = req.query.a;
    const num2 = req.query.b;

    res.status(200).json({
        "output" : `${divide(num1, num2)}`
    })
})

app.listen(3000, () => {
    console.log("server is running on port 3000...");
})