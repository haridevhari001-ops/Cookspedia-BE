const express = require('express')

const userController = require('../Controller/userController')
const recipeController = require('../Controller/recipeController')


const router = express.Router()

router.post('/signup', userController.userSignUp)
router.post('/signin', userController.userSignIn)

router.get('/popular', recipeController.popularRecipes)
router.get('/allrecipes', recipeController.allRecipes)
router.get('/recipes/:id', recipeController.getRecipeDetails);



module.exports = router