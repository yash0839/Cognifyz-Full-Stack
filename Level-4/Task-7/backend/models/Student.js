const studnetSchema = new mongoose.Schema(
    {
        name:{
            type : String,
            required : true,
            trim : true
        },
        email: {
            type : String,
            required : true,
            lowarcase : true,
            trim : true 
        },
        course:{
            type: String,
            required: true,
            trim: true,
        },
        city:{
            type: String,
            required: true,
            trim: true
        },
        createBy:{
            type: mongoose.Schema.types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {timestramps: true}
);

module.exports = mongoose.module("Studnet",studnetSchema)