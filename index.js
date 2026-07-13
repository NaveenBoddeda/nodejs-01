const express = require("express");
const app = express();
const userRouter = require('./routes/user.js')
const  connectMongoDb = require('./dbconnections')
const {logReqRes} = require('./middlewares')


const PORT = 3000;
//db connection
connectMongoDb()

app.use(express.urlencoded({ extended: false })); // middle ware1
app.use(logReqRes("log.txt")); // middle ware 2, these are access to request, response, and can call next middle ware using next(), if we don't call it api requests don't go ahead.

app.use("/api/users",userRouter)


app.listen(PORT, () => {
  console.log("server started running");
});
