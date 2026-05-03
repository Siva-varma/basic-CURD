let express = require("express");
let productsModel = require("./models/products.model");

let app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to the products API");
});


// create product 
app.post("/products", async (req, res) => {
  try {
    let { name, description, price, category, stock } = req.body;

    let newProduct = await productsModel.create({
      name,
      description,
      price,
      category,
      stock,
    });

    return res.status(201).json({
      message: "Product Created Successfully",
      product: newProduct,
    });

  } catch (error) {
    console.log("error in create api", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

// get all products
app.get("/products", async(req,res)=>{
   let products = await productsModel.find()

   res.status(200).json({
    message: " products fetched",
    products
   })
})

// get product by id
app.get("/products/:id", async (req, res) => {
  try {
    let { id } = req.params;

    let product = await productsModel.findById(id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    return res.status(200).json({
      message: "Product fetched successfully",
      product,
    });

  } catch (error) {
    console.log("error in get by id api", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

//edit product by id
app.put("/products/:id", async (req, res) => {
  try {
    let { id } = req.params;
    let { name, description, price, category, stock } = req.body;

    let updatedProduct = await productsModel.findByIdAndUpdate(
      id,
      { name, description, price, category, stock },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    return res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct,
    });

  } catch (error) {
    console.log("error in update api", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

// delete product by id
app.delete("/products/:id", async (req, res) => {
  try {
    let { id } = req.params;

    let deletedProduct = await productsModel.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    return res.status(200).json({
      message: "Product deleted successfully",
      product: deletedProduct,
    });

  } catch (error) {
    console.log("error in delete api", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

module.exports = app;
