const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required.']
    },
    username: {
        type: String,
        required: [true, 'Username is required.'],
        minLength: [4, 'Username must be at least 4 characters long.'],
        maxLength: [100, 'Username must be at most 100 characters long.'],
        trim: true,
        lowercase: true
    },
    email: {
        type: String,
        required: [true, 'Username is required.'],
        trim: true,
        lowercase: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, "Please enter a valid email address."],
        unique: true
    },
    address: {
        street: {
            type: String,
            required: [true, 'Street name is required.']
        },
        suite: {
            type: String,
            required: [true, 'Suite is required.']
        },
        city: {
            type: String,
            required: [true, 'City is required.'],
            match: [/^[A-Za-z\s]+$/, "Only alphabets and spaces are allowed."]
        },
        zipcode: {
            type: String,
            required: [true, 'Zip code is required.'],
            match: [/^\d{5}-\d{4}$/, 'Zip code must follow DDDDD-DDDD format.']
        },
        geo: {
            lat: {
                type: Number,
                required: [true, 'Latitude is required.'],
            },
            lng: {
                type: Number,
                required: [true, 'Longitude is required.']
            },
        }
    },
    phone: {
        type: String,
        required: [true, 'Phone number is required.'],
        match: [/^\d{1}-\d{3}-\d{3}-\d{3}$/, 'Phone number must follow D-DDD-DDD-DDD format.']
    },
    website: {
        type: String,
        required: [true, 'Website is required.'],
        validate: {
            validator: function(v) {
                return /^(http|https):\/\//.test(v);
            },
            message: props => `${props.value} is not a valid website.`
        }
    },
    company: {
        name: {
            type: String,
            required: [true, 'Company name is required.'],
        },
        catchPhrase: {
            type: String,
            required: [true, 'Catchphrase is required.'],
        },
        bs: {
            type: String,
            required: [true, 'Bs is required.'],
        }
    }
});

const User = mongoose.model('User', userSchema);
module.exports = User;