const express = require('express');
const mongoose = require('mongoose');
const Article = require("./Models/Article");
mongoose.connect("mongodb://redabouhennouche:BR3126072006@ac-yhmvkfj-shard-00-00.w7cjxo1.mongodb.net:27017,ac-yhmvkfj-shard-00-01.w7cjxo1.mongodb.net:27017,ac-yhmvkfj-shard-00-02.w7cjxo1.mongodb.net:27017/?ssl=true&replicaSet=atlas-ni7mpu-shard-0&authSource=admin&appName=Cluster0")
    .then(() => {
        console.log("connected to database");
    })
    .catch((err) => {
        console.log("error connecting to database", err);
    });

const app = express();

app.use(express.json());

app.get("/hello", (req, res) => {
    res.send("hello world")
})

app.get("/hi", (req, res) => {
    res.send("hi world")
})

app.get("/sum/:nb1/:nb2", (req, res) => {

    const nb1 = req.params.nb1;
    const nb2 = req.params.nb2;
    const total = parseInt(nb1, 10) + parseInt(nb2, 10);
    res.send(`the sum is ${total}`);
})
app.post("/sayhello", (req, res) => {
    const name = req.body.name;
    const age = req.query.age;

    res.json({
        name: name,
        age: age
    })
})
app.get("/html", (req, res) => {
    let str = "";

    for (let i = 0; i < 10; i++) {
        str += i + " * ";
    }

    res.render("number.ejs", { str: str });
});


app.post("/article", async (req, res) => {
    const article = new Article();
    article.title = req.body.title;
    article.content = req.body.content;
    article.NumberOfViews = 0;
    await article.save();
    res.json(article);
})
app.get("/article", async (req, res) => {
    const articles = await Article.find();
    res.json(articles);
    console.log(articles);
})
app.get("/article/:id", async (req, res) => {
    const article = await Article.findById(req.params.id);
    if (!article) {
        return res.json({ message: "article not found" });
    }
    res.json(article);
})
app.delete("/article/:id", async (req, res) => {
    const article = await Article.findByIdAndDelete(req.params.id);
    if (!article) {
        return res.json({ message: "article not found" });
    }
    res.json({ message: "article deleted" });
})



app.get("/articlehtml", async (req, res) => {
    const articles = await Article.find();
    res.render("article.ejs", { articles: articles });
})

app.listen(3000, () => {
    console.log("Server is running on port 3000")
})