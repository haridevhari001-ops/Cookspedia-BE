const testimonies = required('mongoose')

const testimonySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },

    testimony: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true,
        default: "pending"
    }
})

const testimonies = mongoose.model('testimonie', testimonySchema)

module.exports = testimonies