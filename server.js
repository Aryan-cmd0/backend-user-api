// import logger from './middleware/middleware';

const express = require('express');
const logger = require('./middleware/middleware');
const userRoutes = require('./routes/userRoutes');

const app = express();
app.use(express.json())


app.use(logger)
app.use("/api",userRoutes)

app.listen(3000,()=>{
    console.log('Server is running on port http://localhost:3000');
})