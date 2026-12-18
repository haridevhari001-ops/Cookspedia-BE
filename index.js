require('dotenv').config();

console.log("URI loaded:", !!process.env.CONNECTION_STRING);

const express = require('express');
const cors = require('cors');
const routes = require('./Routes/routes');
require('./DbConnect/db');

const server = express();

server.use(express.json());
server.use(cors());
server.use(routes);

server.listen(3000, () => {
    console.log("Server Running at: 3000");
});