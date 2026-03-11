const express = require('express');
const router = express.Router();

let pizzas = [
    {
        id: 1,
        cost: 9999,
        size: 1,
        type: "chicken1"
    },
    {
        id: 2,
        cost: 999,
        size: 2,
        type: "chicken2"
    },
    {
        id: 3,
        cost: 99,
        size: 3,
        type: "chicken3"
    },
    {
        id: 4,
        cost: 9,
        size: 4,
        type: "chicken4"
    }
];

// Get all pizzas
router.get("/", (req, res) => {
    res.send(pizzas);
});

// Get pizza by ID
router.get("/:id", (req, res) => {
    const id = Number(req.params.id);
    const pizza = pizzas.find(pizza => pizza.id === id);

    if (!pizza) {
        return res.status(404).send({ message: 'No pizza found with this id.' });
    }

    res.send(pizza);
});

// Delete pizza by ID
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);
    const initialLength = pizzas.length;

    pizzas = pizzas.filter(pizza => pizza.id !== id);
    const pizzaDeleted = pizzas.length < initialLength;

    if (pizzaDeleted) {
        res.send(`Pizza with id ${id} deleted.`);
    } else {
        res.status(404).send({ message: `No pizza found with id ${id}.` });
    }
});

// Update pizza by ID
router.put("/:id", (req, res) => {
    const id = Number(req.params.id);
    const { cost, size, type } = req.body;

    
    const pizzaIndex = pizzas.findIndex(pizza => pizza.id === id);

    if (pizzaIndex === -1) {
        return res.status(404).send({ message: 'No pizza found with this id.' });
    }

    
    if (cost !== undefined) pizzas[pizzaIndex].cost = cost;
    if (size !== undefined) pizzas[pizzaIndex].size = size;
    if (type !== undefined) pizzas[pizzaIndex].type = type;

    res.send(`Pizza with id ${id} is updated.`);
});
////////////////////////

router.post("/", (req, res) => {
    const { cost, size, type } = req.body;

    if (!cost || !size || !type) {
        return res.status(400).send({ message: 'Cost, size, and type are required fields.' });
    }
    const newId = pizzas.length ? pizzas[pizzas.length - 1].id + 1 : 1;

    const newPizza = {
        id: newId,
        cost,
        size,
        type
    };

    pizzas.push(newPizza);
    res.status(201).send(newPizza);
});

module.exports = router;
