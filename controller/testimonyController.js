const testimonies = require(' .. /Models/testimonyModel')


//to add testinony by guest user
exports.addTestimony = async (req, res) => {
    const { name, email, testinony } = req.body
    const newTestimony = await testimonies.create({
        name, email, testimony= req.body
    })
    res.status(201).json(newTestimony)
}



//list all approved testimonies
exports.approvedTestimonies = async (req, res) => {
    const approvedList = await testimonies.find({
        status: 'approved'
    })
    res.status(288).json(approvedList)
}