import mongoose from 'mongoose';
import validator from 'validator';

const reservationSchema=new mongoose.Schema({
    firstName:{
        type:String,
        required:true,
        minilength:[7,"First name conatins at least 7 character"],
        maxlength:[50,"First name conatins at least 20 character"],
    },
   lastName:{
        type:String,
        required:true,
        miniLength:[7,"last name conatins at least 7 character"],
        maxLength:[50,"last name conatins at least 20 character"],
    },
    email:{
         type:String,
        required:true,
        validator:[validator.isEmail,"Provide a valid email"],
    },
   phone:{
         type:String,
        required:true,
         miniLength:[10,"phone number must contains only 11 digit "],
        maxLength:[10,"phone number must contains only 11 digit"],
    },
    time:{
        type:String,
        required:true,
    },
    date:{
        type:String,
        required:true, 
    }
    });

    export const Reservation=mongoose.model('Reservation',reservationSchema)

