
const recipes = require('../Models/recipeModel');

// Get popular recipes
exports.popularRecipes = async (req, res) => {
    try {
        const popularRecipeList = await recipes.find()
            .sort({ rating: -1, reviewCount: -1 })
            .limit(3);

        res.status(200).json(popularRecipeList);

    } catch (err) {
        res.status(500).json({
            message: "Failed to fetch popular recipes",
            error: err.message
        });
    }
};


// Get all recipes
exports.allRecipes = async (req, res) => {
    try {
        const allRecipeList = await recipes.find()
            .sort({ id: 1 });

        res.status(200).json(allRecipeList);

    } catch (err) {
        res.status(500).json({
            message: "Failed to fetch recipes",
            error: err.message
        });
    }
};
exports.getRecipeDetails = async (req, res) => {
    try {
        const recipe = await recipes.findById(req.params.id);

        if (!recipe) {
            return res.status(404).json({
                message: "Recipe not found"
            });
        }

        res.status(200).json(recipe);

    } catch (err) {
        res.status(500).json({
            message: "Error fetching recipe",
            error: err.message
        });
    }
};
