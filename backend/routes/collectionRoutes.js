const express = require("express");

const router = express.Router();

const {
    getAllCollections,
    getCollectionById,
    addCollection,
    updateCollection,
    deleteCollection
} = require("../controllers/collectionController");

// GET /api/collections
router.get("/", getAllCollections);
router.get("/:id", getCollectionById);
router.post("/" , addCollection);
router.put("/:id", updateCollection);
router.delete("/:id", deleteCollection);

module.exports = router;``