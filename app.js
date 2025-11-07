if(process.env.NODE_ENV != "production") { require('dotenv').config();  }


const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const expressError = require("./utils/expressError.js");
const listingRouter = require("./routes/listings.js");
const reviewRouter  = require("./routes/review.js");
const userRouter = require("./routes/user.js");

const session = require("express-session");
const mongoStrore = require("connect-mongo");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");


 //const MONGO_URL = "mongodb://127.0.0.1:27017/wonderlust";
const dbUrl = process.env.ATLASDB_URL;

main().then((res) => {
  console.log("connected to DB");
}).catch(err => {console.log(err)});

async function main() {
 await  mongoose.connect(dbUrl);
};

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));
app.use(express.json());

const store = mongoStrore.create({
  mongoUrl: dbUrl, 
  crypto : {
    secret: process.env.SECRET,
  },
  touchAfter: 24 * 3600,
});


const sessionOption = {
  store,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 *1000,
    maxAge: 7 * 24 * 60 * 60 *1000,
    httpOnly: true,
  },
}

store.on("error", () => {
  console.log("ERROR IN MONGO SESSION STORE", err);
});

app.use(session(sessionOption));
app.use(flash());


//user authentication
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());



app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
});

//demo user
// app.get("/demouser", async (req, res) => {
//   let fakeUser = new User({
//     email: "student@gmail.com", 
//     username: "delat_student"
//   });

//   let ragisteredUser = await  User.register(fakeUser, "abcd123");
//   res.send(ragisteredUser);
// })

app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);

app.use( (req, res, next) => {
  next(new expressError(404, "page not found"));
});

app.use((err, req, res, next) => {
let {status = 500, message = "something went wrong"} = err;
res.status(status).render("error.ejs", {message});
} );


app.listen(8080, (req, res) => {
  console.log("app is listening at port 8080");
});