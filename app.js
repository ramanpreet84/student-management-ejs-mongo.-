const express = require('express');
const mongoose = require('mongoose');

const app = express();


const Student = require('./models/Student');


app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

mongoose.connect('mongodb://localhost:27017/student')
.then(() => console.log("connected"))
.catch(err => console.log(err));

app.get('/', async (req, res) => {
    const students = await Student.find();
    res.render('index', { students });
});


app.get('/add', (req, res) => {
    res.render('add');
});


app.post('/add', async (req, res) => {
    const { name, email, course } = req.body;

    const student = new Student({ name, email, course });
    await student.save();

    res.redirect('/');
});


app.get('/delete/:id', async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.redirect('/');
});


app.listen(3000, () => {
    console.log("server running on port 3000");
});