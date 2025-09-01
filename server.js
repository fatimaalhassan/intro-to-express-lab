const express = require('express');
const validator = require('validator');

const app = express();

const port = 3000;

//array collectibles
  const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];

//arry shoes
  const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];




app.get('/greetings/:username', (req, res) => {

  const { username } = req.params;

  res.send(`Hello there, ${username}! What a delight it is to see you once more, ${username}.`);

});


app.get('/roll/:number', (req, res) => {

  const raw = req.params.number;


  if (!validator.isInt(raw)) {

    return res.send('You must specify a number.');

  }

  const n = Number(raw);

  const roll = Math.floor(Math.random() * (n + 1));

  res.send(`You rolled a ${roll}.`);

});

// 3) Collectibles


app.get('/collectibles/:index', (req, res) => {

  const raw = req.params.index;


  if (!validator.isInt(index)) {

    return res.send("This item is not yet in stock. Check back soon!");

  }

  const index = Number(raw);

  const item = collectibles[index];

  if (!item) {

    return res.send("This item is not yet in stock. Check back soon!");

  }

  res.send(`So, you want the ${item.name}? For ${item.price}, it can be yours!`);

});




app.get('/hello', (req, res) => {
    res.send(`Hello there, ${req.query.name}! I hear you are ${req.query.age} years old!`);
});

 



app.get('/shoes', (req, res) => {

  let results = shoes;


  if (req.query['min-price']) {

    const minPrice = Number(req.query['min-price']);

    results = results.filter(shoe => shoe.price >= minPrice);

  }


  if (req.query['max-price']) {

    const maxPrice = Number(req.query['max-price']);

    results = results.filter(shoe => shoe.price <= maxPrice);

  }


  if (req.query.type) {

    results = results.filter(shoe => shoe.type === req.query.type);

  }

  res.json(results); 

});

app.listen(port, () => {

  console.log(`Server running at http://localhost:${port}`);

});
 



