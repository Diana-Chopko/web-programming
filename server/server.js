const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

let cars = [
    { id: 1, brand: 'Tesla', model: 'Model S', type: 'Electric', color: 'White', price: '79,990', image: '/images/tesla_model_s.jpg', speed: 250 },
    { id: 2, brand: 'BMW', model: 'M5 Competition', type: 'Sedan', color: 'Blue', price: '105,000', image: '/images/bmw_m5_competition.jpg', speed: 305 },
    { id: 3, brand: 'Audi', model: 'RS e-tron GT', type: 'Electric', color: 'Red', price: '104,900', image: '/images/audi_rs_etron_gt.jpg', speed: 250 },
    { id: 4, brand: 'Porsche', model: 'Taycan', type: 'Electric', color: 'White', price: '90,000', image: '/images/porsche_taycan.jpg', speed: 260 },
    { id: 5, brand: 'Mercedes', model: 'AMG GT', type: 'Coupe', color: 'Silver', price: '118,000', image: '/images/mercedes_amg_gt.jpg', speed: 312 },
    { id: 6, brand: 'Ford', model: 'Mustang', type: 'Coupe', color: 'Blue', price: '55,000', image: '/images/ford_mustang.jpg', speed: 249 }
];

// READ, SEARCH, FILTER BY TYPE, SORT BY PRICE
app.get('/api/cars', (req, res) => {
    const { search, sort, type } = req.query;
    let result = [...cars];

    if (search) {
        const query = search.toLowerCase();
        result = result.filter(car => 
            car.brand.toLowerCase().includes(query) || 
            car.model.toLowerCase().includes(query)
        );
        console.log(`[SEARCH] Виконано пошук за: "${search}". Знайдено записів: ${result.length}`);
    }

    if (type && type !== 'All') {
        result = result.filter(car => car.type === type);
        console.log(`[FILTER] Відфільтровано за типом: "${type}". Знайдено записів: ${result.length}`);
    }

    if (!search && !sort && (!type || type === 'All')) {
        console.log(`[READ] Отримано запит. Відправлено записів: ${result.length}`);
    }

    res.json(result);
});

// COUNT
app.get('/api/cars/total-speed', (req, res) => {
    const totalSpeed = cars.reduce((acc, car) => acc + Number(car.speed), 0);
    console.log(`[COUNT] Підраховано загальну швидкість всіх авто: ${totalSpeed} км/год`);
    res.json({ totalSpeed });
});

// CREATE
app.post('/api/cars', (req, res) => {
    const newCar = {
        id: cars.length > 0 ? Math.max(...cars.map(c => c.id)) + 1 : 1,
        ...req.body
    };
    cars.push(newCar);
    console.log(`[CREATE] Додано нове авто: ${newCar.brand}`);
    res.status(201).json(newCar);
});

// UPDATE
app.put('/api/cars/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = cars.findIndex(c => c.id === id);
    
    if (index !== -1) {
        cars[index] = { id, ...req.body };
        console.log(`[UPDATE] Оновлено дані авто з ID: ${id}`);
        res.json(cars[index]);
    } else {
        res.status(404).json({ message: "Авто не знайдено" });
    }
});

// DELETE
app.delete('/api/cars/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = cars.length;
    cars = cars.filter(c => c.id !== id);
    
    if (cars.length < initialLength) {
        console.log(`[DELETE] Видалено авто з ID: ${id}`);
        res.status(204).send();
    } else {
        res.status(404).json({ message: "Авто не знайдено" });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Бекенд запущено на http://localhost:${PORT}`);
    console.log(`Очікування CRUD операцій...`);
});