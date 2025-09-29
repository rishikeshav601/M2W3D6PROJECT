const express = require('express');
const app = express();

const studentRoutes = require('./src/routers/studentRoutes');
const todoRoutes = require('./src/routers/todoRoutes');
const cartRoutes = require('./src/routers/cartRoutes');

app.use(express.json());

app.use('/', studentRoutes);
app.use('/', todoRoutes);
app.use('/', cartRoutes);

app.listen(3000, () => {
    console.log('Server is running ');
});
