const express = require('express');
const app = express();
require("./conn/conn")();
app.use(express.json());
const auth = require('./routes/auth.js')

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use('/auth',auth);
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});