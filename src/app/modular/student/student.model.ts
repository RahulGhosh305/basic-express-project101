import mongoose, { Schema, Model } from 'mongoose';
import { Guardian, Student, UserName } from './student.interface';

// Create a Schema corresponding to the document interface.
const UserNameSchema: Schema<UserName> = new Schema({
  first: { type: String, required: true },
  middle: { type: String },
  last: { type: String, required: true },
});

const GuardianSchema: Schema<Guardian> = new Schema({
  name: { type: String, required: [true, 'Name Must be Need'] },
  relation: { type: String, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
  contact: { type: String, required: true },
  status: { type: String, enum: ['active', 'inactive'], required: true },
});

const StudentSchema: Schema<Student> = new Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: UserNameSchema, required: true },
  status: { type: String, enum: ['active', 'inactive'], required: true },
  age: { type: Number, required: true },
  grade: { type: String, required: true },
  enrolled: { type: Boolean, required: true },
  bloodGroup: {
    type: String,
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
  },
  presentAddress: {
    street: { type: String },
    city: { type: String },
    state: { type: String },
    zipCode: { type: String },
  },
  guardian: { type: GuardianSchema },
  contractsNo: { type: Number, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  emergencyContact: {
    name: { type: String },
    phone: { type: String },
  },
});

// Create a Model.
export const StudentModel: Model<Student> = mongoose.model(
  'Student',
  StudentSchema,
);
