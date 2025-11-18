import Product from "../models/Product.js";

// 📌 Récupérer tous les produits
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("producer", "name");
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📌 Récupérer un produit par ID
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Produit non trouvé" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📌 Créer un produit
export const createProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.json({ message: "Produit créé", product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// 📌 Supprimer un produit
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Produit non trouvé" });
    }

    res.json({ message: "Produit supprimé" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📌 Produits d’un producteur donné
export const getProductsByProducer = async (req, res) => {
  try {
    const products = await Product.find({ producer: req.params.id });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/products/:id
export const updateProduct = async (req, res) => {
  try {
    const productId = req.params.id;

    // si nouvelle image envoyée
    let imageUrl = req.body.image;

    if (req.file) {
      // upload vers cloudinary
      const result = await cloudinary.uploader.upload(req.file.path);
      imageUrl = result.secure_url;
    }

    const updated = await Product.findByIdAndUpdate(
      productId,
      {
        name: req.body.name,
        price: req.body.price,
        stock: req.body.stock,
        description: req.body.description,
        image: imageUrl
      },
      { new: true }
    );

    res.json({ message: "Produit mis à jour", product: updated });
  } catch (error) {
    console.error("Erreur modification produit :", error);
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

