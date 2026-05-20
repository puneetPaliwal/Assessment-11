const express = require('express');

const mongoose = require('mongoose');

const dotenv = require('dotenv');

const session = require('express-session');

const flash = require('connect-flash');

const methodOverride = require('method-override');

const studentRoutes = require('./routes/studentRoutes');


dotenv.config();

const app = express();


mongoose.connect(process.env.MONGO_URI)

.then(() => console.log('MongoDB Connected'))

.catch(err => console.log(err));


app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

app.use(methodOverride('_method'));


app.set('view engine', 'ejs');


app.use(session({

    secret: 'studentapp',

    resave: false,

    saveUninitialized: false
}));

app.use(flash());

app.use((req, res, next) => {

    res.locals.success = req.flash('success');

    next();
});


app.use('/', studentRoutes);


app.listen(process.env.PORT, () => {

    console.log(`Server running on port ${process.env.PORT}`);

});