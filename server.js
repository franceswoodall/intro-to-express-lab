// Import Express
const express = require('express')

// Create an Express app
const app = express()

// Test 
app.get('/', (req, res) => {
    res.send('<h1>Hello World</h1>')
}); 

// Exercise 1: Greet the User

app.get('/greetings/:userName', (req, res) => {
    const userName = req.params.userName; 
    res.send(`<h1>Hello there, ${userName}!</h1>`); 
}); 

// Exercise 2: Rolling the Dice

app.get('/roll/:diceNumber', (req, res) => {
    const diceNumber = req.params.diceNumber;

    if (isNaN(diceNumber)) {
        return res.send('You must specify a number'); 
    } else {
        const max = Number(diceNumber); 
        const rolled = Math.floor(Math.random() * (max + 1));
    
        res.send(`<h1>You rolled a ${rolled}</h1>`); 
    }
}); 

// Exercise 3: I want THAT One! 
  const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];

app.get('/collectibles/:index', (req, res) => {
    const index = req.params.index; 
    
    if (isNaN(index) || index < 0 || index >=collectibles.length) {
        return res.send('This item is not yet in stock. Check back soon!');
    } else {
        const item = collectibles[index]; 
    res.send(`<h1>So you want the ${item.name}? For ${item.price} it can be yours!`); 
    }
}); 

// Exercise 4 

  const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];

app.get('/shoes', (req, res) => {
    const minPrice = req.query['min-price'];
    const maxPrice = req.query['max-price']; 
    const type = req.query.type; 

    const passedFilter = []; 

    shoes.forEach((shoe) => {
        let validShoe = true; 

        if (minPrice && shoe.price < Number(minPrice)) {
            validShoe = false; 
        } 

        if (maxPrice && shoe.price > Number(maxPrice)) {
            validShoe = false; 
        }

        if (type && shoe.type !==type) {
            validShoe = false; 
        }

        if (validShoe) {
           passedFilter.push(shoe);  
        }
    }); 

    res.send(passedFilter); 
}); 

// Listen for requests on port 3000
app.listen(3000, () => {
  console.log('Listening on port 3000')
})

