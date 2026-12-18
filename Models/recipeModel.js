
const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
    id: Number,

    name: {
        type: String,
        required: true
    },

    ingredients: {
        type: [String],
        required: true
    },

    instructions: {
        type: [String],
        required: true
    },

    prepTimeMinutes: {
        type: Number,
        required: true
    },

    cookTimeMinutes: {
        type: Number,
        required: true
    },

    servings: {
        type: Number,
        required: true
    },

    difficulty: {
        type: String,
        required: true
    },

    cuisine: {
        type: String,
        required: true
    },

    caloriesPerServing: {
        type: Number,
        required: true
    },

    tags: [String],

    userId: Number,

    image: {
        type: String,
        required: true
    },

    rating: Number,

    reviewCount: Number,

    mealType: [String]
});

// Connect to the existing MongoDB collection: recipies
const recipes = mongoose.model(
    'recipes',
    recipeSchema,
    'recipies'
);

module.exports = recipes;
