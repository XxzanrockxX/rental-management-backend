const mongoose = require('mongoose');

const contractSchema = new mongoose.Schema(
  {
    // Trabajador propietario del contrato
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    // Referencia al cliente registrado
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      required: true,
    },

    // Copia histórica de los datos del cliente
    customerSnapshot: {
      fullName: { type: String, required: true },
      nationalId: { type: String, required: true },
      address: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      workReference: { type: String, default: '' },
      workReferencePhone: { type: String, default: '' },
      personalReference: { type: String, default: '' },
      personalReferencePhone: { type: String, default: '' },
    },

    // Referencia al vehículo registrado
    vehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Vehicle',
      required: true,
    },

    // Copia histórica de los datos del vehículo
    vehicleSnapshot: {
      brand: { type: String, required: true },
      model: { type: String, required: true },
      year: { type: Number, required: true },
      color: { type: String, required: true },
      plate: { type: String, required: true },
      chassis: { type: String, required: true },
      engine: { type: String, required: true },
    },

    // Fechas y horas del alquiler
    departureDate: {
      type: Date,
      required: true,
    },
    departureTime: {
      type: String,
      required: true,
    },
    arrivalDate: {
      type: Date,
      required: true,
    },
    arrivalTime: {
      type: String,
      required: true,
    },

    // Kilometraje
    departureKms: {
      type: Number,
      required: true,
      min: 0,
    },
    arrivalKms: {
      type: Number,
      min: 0,
      default: null,
    },
    kilometersTraveled: {
      type: Number,
      min: 0,
      default: null,
    },

    // Equipamiento entregado
    equipment: {
      type: [String],
      default: [],
    },

    // Nivel de combustible: 0 a 10
    fuelLevel: {
      type: Number,
      required: true,
      min: 0,
      max: 10,
      validate: {
        validator: Number.isInteger,
        message: 'Fuel level must be an integer.',
      },
    },

    // Daños marcados sobre la imagen
    damageMarkers: {
      type: [
        {
          x: {
            type: Number,
            required: true,
            min: 0,
            max: 100,
          },
          y: {
            type: Number,
            required: true,
            min: 0,
            max: 100,
          },
          _id: false,
        },
      ],
      default: [],
    },

    // Observaciones del vehículo
    vehicleObservations: {
      type: String,
      default: '',
      trim: true,
    },

    deliveredBy: {
      type: String,
      default: '',
      trim: true,
    },

    // Destino del viaje
    destination: {
      type: String,
      required: true,
      trim: true,
    },

    selectedLocation: {
      name: {
        type: String,
        required: true,
      },
      latitude: {
        type: Number,
        required: true,
        min: -90,
        max: 90,
      },
      longitude: {
        type: Number,
        required: true,
        min: -180,
        max: 180,
      },
      admin1: {
        type: String,
        default: '',
      },
      country: {
        type: String,
        default: '',
      },
    },

    locationDescription: {
      type: String,
      default: '',
    },

    // Recomendación generada por el pronóstico
    travelRecommendation: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

contractSchema.index({ createdBy: 1, createdAt: -1 });

module.exports = mongoose.model('Contract', contractSchema);
