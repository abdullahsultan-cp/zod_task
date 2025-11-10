require('dotenv').config;
const express = require('express');
const myRoutes = require('./Routes/myRoutes.js');

const app = express();

app.use(express.json());


app.use('', myRoutes);

module.exports = app;
