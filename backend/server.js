require("dotenv").config();
const app = require('./src/app');
const connectedToDB = require('./src/config/db')
connectedToDB();
app.listen(3000,()=>{
  console.log("server running on port 3000")
})