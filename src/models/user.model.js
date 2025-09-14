const mongoose = require("mongoose");

const UserSchema = mongoose.Schema({
    name: {
        type : String,
        require: true
    },
    email: {
        type : String,
        require: true
    },
    password: {
        type : String,
        require: true
    }
})

UserSchema.index({name : 1})
UserSchema.index({email : 1})

const User = mongoose.model('User', UserSchema);

module.exports = User;