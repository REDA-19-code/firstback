const mondoose = require("mongoose");
const Scheme = mondoose.Schema;

const articleScheme = new Scheme({
    title: String,
    content: String,
    NumberOfViews: Number
});

const Article = mondoose.model("Article", articleScheme);
module.exports = Article; 