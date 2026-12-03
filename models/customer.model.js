const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema(
  {
    nationalId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      match: [/^\d{10}$/, 'The identification number must contain 10 digits.'],
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 150,
    },
    address: {
      type: String,
      required: true,
      trim: true,
      maxlength: 250,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    workReference: {
      type: String,
      trim: true,
      default: '',
    },
    workReferencePhone: {
      type: String,
      trim: true,
      default: '',
    },
    personalReference: {
      type: String,
      trim: true,
      default: '',
    },
    personalReferencePhone: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

module.exports = mongoose.model('Customer', customerSchema);
