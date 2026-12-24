const express = require("express");
require("dotenv").config();

const routes = require("./routes/client/index.route");

const app = express();
const port = process.env.PORT;

app.set("views", "./views");
app.set("view engine", "pug");

app.use(express.static("public"));

routes(app);

// app.get("/", (req, res) => {
//     res.render("client/pages/home/index.pug");
// });

// app.get("/products", (req, res) => {
//     res.render("client/pages/products/index.pug");
// });

app.listen(port, () => {
    console.log(`Server đang chạy tại http://localhost:${port}`);
});