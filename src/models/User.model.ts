import mongoose from "mongoose";
import { IUser } from "../types/User.types";
import bcrypt from "bcrypt";

export interface UserDocument extends Omit<IUser, '_id'>, mongoose.Document { 
    comparePassword(password: string): boolean;
}

const userSchema = new mongoose.Schema<UserDocument>({
    name: {
        type: String,
        required: [true, 'name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'email is required'],
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, 'password is required'],
        minlength: [6, 'password must be at least 6 characters long']
    },
    mobile: {
        type: String,
        maxlength: [10, 'mobile number must be at most 10 characters long'],
        trim: true
    }
}, {
    timestamps: true
});

userSchema.pre('save', function () {
    if (this.isModified('password')) {
        this.password = bcrypt.hashSync(this.password, 10);
    }
});

userSchema.methods.comparePassword = function (password: string): boolean {
    return bcrypt.compareSync(password, this.password);
};

const UserModel = (mongoose.models.User as mongoose.Model<UserDocument>) || mongoose.model<UserDocument>('User', userSchema);
export default UserModel;
