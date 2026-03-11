const express = require('express');
const routes = require('./routes/products.js');

const app = express();
const port =6009;

app.use(express.json());

app.use("/products",routes);



app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });