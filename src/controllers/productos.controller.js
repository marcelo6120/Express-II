const querystring = require("querystring");

const index = (req, res) => {
    const query = querystring.stringify(req.query);
    const url = "https://fakestoreapi.com/products" + (query ? "?" + query : "");

    fetch(url)
        .then(r => r.json())
        .then(productos => {
            res.render("productos", { productos });
        })
        .catch(err => {
            console.error(err);
            res.send("Error al obtener productos");
        });
};

module.exports = { index };
