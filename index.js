const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Мій додаток на Express');
});

app.listen(port, () => {
  console.log(`Сервер працює на порту ${port}`);
});