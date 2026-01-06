const express = require('express')
const app = express();

const userRouter = require('./router/userRouter');

app.use(express.json());
app.use('/v1',userRouter)

app.get("/", (req, res) => {
  res.send("Hello from Express");
}); 


module.exports = app