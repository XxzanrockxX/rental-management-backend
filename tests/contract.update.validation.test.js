const test = require('node:test');
const assert = require('node:assert/strict');

const {
  contractUpdateSchema,
} = require('../utils/contract.update.validation');

const validContractUpdate = {
  nationalId: '9999999999',
  fullName: 'Cliente de prueba',
  address: 'Manta, Ecuador',
  email: 'cliente@correo.com',
  phone: '0999999999',
  workReference: 'Empresa de prueba',
  workReferencePhone: '0991111111',
  personalReference: 'Persona de referencia',
  personalReferencePhone: '0992222222',

  plate: 'ABC1234',
  brand: 'Toyota',
  model: 'Hilux',
  year: 2025,
  color: 'Blanco',
  chassis: 'CHASIS123',
  engine: 'MOTOR123',

  departureDate: '2026-12-04',
  departureTime: '09:00',
  arrivalDate: '2026-12-05',
  arrivalTime: '18:00',

  departureKms: 25000,
  arrivalKms: 25300,
  kilometersTraveled: 300,

  equipment: ['Antena', 'Espejos', 'Herramientas'],
  fuelLevel: 8,
  damageMarkers: [{ x: 35, y: 45 }],

  vehicleObservations: 'Vehículo en buen estado.',
  deliveredBy: 'Trabajador de prueba',

  destination: 'Manta',
  selectedLocation: {
    name: 'Manta',
    latitude: -0.9677,
    longitude: -80.7126,
    admin1: 'Manabí',
    country: 'Ecuador',
  },

  locationDescription: 'Manta, Manabí, Ecuador',
  travelRecommendation: 'Conduzca con precaución.',
};

test('Debe aceptar una actualización con todos los datos válidos', () => {
  const { error } = contractUpdateSchema.validate(validContractUpdate);

  assert.equal(error, undefined);
});

test('Debe aceptar una actualización sin fecha ni hora de llegada', () => {
  const contract = { ...validContractUpdate };
  delete contract.arrivalDate;
  delete contract.arrivalTime;

  const { value, error } = contractUpdateSchema.validate(contract);

  assert.equal(error, undefined);
  assert.equal(value.arrivalDate, null);
  assert.equal(value.arrivalTime, '');
});

test('Debe rechazar una actualización con fecha pero sin hora de llegada', () => {
  const contract = {
    ...validContractUpdate,
    arrivalTime: '',
  };

  const { error } = contractUpdateSchema.validate(contract);

  assert.ok(error);
});

test('Debe aceptar una actualización sin kilometrajes', () => {
  const contract = { ...validContractUpdate };
  delete contract.departureKms;
  delete contract.arrivalKms;
  delete contract.kilometersTraveled;

  const { value, error } = contractUpdateSchema.validate(contract);

  assert.equal(error, undefined);
  assert.equal(value.departureKms, null);
  assert.equal(value.arrivalKms, null);
  assert.equal(value.kilometersTraveled, null);
});

test('Debe rechazar una cédula inválida', () => {
  const { error } = contractUpdateSchema.validate({
    ...validContractUpdate,
    nationalId: '12345',
  });

  assert.ok(error);
});

test('Debe rechazar un correo electrónico inválido', () => {
  const { error } = contractUpdateSchema.validate({
    ...validContractUpdate,
    email: 'correo-invalido',
  });

  assert.ok(error);
});

test('Debe normalizar la placa a mayúsculas', () => {
  const { value, error } = contractUpdateSchema.validate({
    ...validContractUpdate,
    plate: 'abc1234',
  });

  assert.equal(error, undefined);
  assert.equal(value.plate, 'ABC1234');
});

test('Debe rechazar una hora de salida inválida', () => {
  const { error } = contractUpdateSchema.validate({
    ...validContractUpdate,
    departureTime: '25:90',
  });

  assert.ok(error);
});

test('Debe rechazar una llegada anterior a la salida', () => {
  const { error } = contractUpdateSchema.validate({
    ...validContractUpdate,
    arrivalDate: '2026-12-03',
  });

  assert.ok(error);
});

test('Debe rechazar kilometraje de llegada inferior al de salida', () => {
  const { error } = contractUpdateSchema.validate({
    ...validContractUpdate,
    arrivalKms: 24000,
  });

  assert.ok(error);
});

test('Debe rechazar un nivel de combustible superior a 10', () => {
  const { error } = contractUpdateSchema.validate({
    ...validContractUpdate,
    fuelLevel: 11,
  });

  assert.ok(error);
});

test('Debe rechazar marcadores de daños fuera del rango permitido', () => {
  const { error } = contractUpdateSchema.validate({
    ...validContractUpdate,
    damageMarkers: [{ x: 120, y: 45 }],
  });

  assert.ok(error);
});

test('Debe rechazar coordenadas geográficas inválidas', () => {
  const { error } = contractUpdateSchema.validate({
    ...validContractUpdate,
    selectedLocation: {
      ...validContractUpdate.selectedLocation,
      latitude: 120,
    },
  });

  assert.ok(error);
});
