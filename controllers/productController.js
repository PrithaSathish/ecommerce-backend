const { products } = require("../data/store");

exports.getProducts = (req, res) => {
    res.json(products);
};

exports.addProduct = (req, res) => {
    const { name, price, description } = req.body;
    if (!name || !price) {
        return res.status(400).json({ message: "Name and price are required" });
    }
    const newProduct = {
        id: products.length + 1,
        name,
        price,
        description: description || "",
        seller: req.user.username
    };
    products.push(newProduct);
    res.json({ message: "Product added successfully", product: newProduct });
};

exports.updateProduct = (req, res) => {
    const product = products.find(p => p.id == req.params.id);
    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }
    Object.assign(product, req.body);
    res.json({ message: "Product updated successfully", product });
};

exports.deleteProduct = (req, res) => {
    const index = products.findIndex(p => p.id == req.params.id);
    if (index === -1) {
        return res.status(404).json({ message: "Product not found" });
    }
    products.splice(index, 1);
    res.json({ message: "Product deleted successfully" });
};
