const test = require('node:test');
const assert = require('node:assert/strict');

const { contractSchema } = require('../utils/contract.validation');

const validContract = {
  nationalId: '9999999999',
  plate: 'ABC1234',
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

test('Debe aceptar un contrato con datos válidos', () => {
  const { error } = contractSchema.validate(validContract);

  assert.equal(error, undefined);
});

test('Debe aceptar un contrato sin fecha ni hora de llegada', () => {
  const contract = { ...validContract };
  delete contract.arrivalDate;
  delete contract.arrivalTime;

  const { value, error } = contractSchema.validate(contract);

  assert.equal(error, undefined);
  assert.equal(value.arrivalDate, null);
  assert.equal(value.arrivalTime, '');
});

test('Debe aceptar un contrato sin ningún kilometraje', () => {
  const contract = { ...validContract };
  delete contract.departureKms;
  delete contract.arrivalKms;
  delete contract.kilometersTraveled;

  const { value, error } = contractSchema.validate(contract);

  assert.equal(error, undefined);
  assert.equal(value.departureKms, null);
  assert.equal(value.arrivalKms, null);
  assert.equal(value.kilometersTraveled, null);
});

test('Debe aceptar un contrato sin fecha de llegada ni kilometrajes', () => {
  const contract = { ...validContract };
  delete contract.arrivalDate;
  delete contract.arrivalTime;
  delete contract.departureKms;
  delete contract.arrivalKms;
  delete contract.kilometersTraveled;

  const { error } = contractSchema.validate(contract);

  assert.equal(error, undefined);
});

test('Debe rechazar una cédula que no tenga 10 dígitos', () => {
  const { error } = contractSchema.validate({
    ...validContract,
    nationalId: '12345',
  });

  assert.ok(error);
});

test('Debe rechazar una placa vacía', () => {
  const { error } = contractSchema.validate({
    ...validContract,
    plate: '',
  });

  assert.ok(error);
});

test('Debe normalizar la placa a mayúsculas', () => {
  const { value, error } = contractSchema.validate({
    ...validContract,
    plate: 'abc1234',
  });

  assert.equal(error, undefined);
  assert.equal(value.plate, 'ABC1234');
});

test('Debe rechazar una hora de salida con formato incorrecto', () => {
  const { error } = contractSchema.validate({
    ...validContract,
    departureTime: '25:90',
  });

  assert.ok(error);
});

test('Debe rechazar una hora de llegada con formato incorrecto cuando se proporciona', () => {
  const { error } = contractSchema.validate({
    ...validContract,
    arrivalTime: '25:90',
  });

  assert.ok(error);
});

test('Debe rechazar una llegada anterior a la salida', () => {
  const { error } = contractSchema.validate({
    ...validContract,
    arrivalDate: '2026-12-03',
    arrivalTime: '18:00',
  });

  assert.ok(error);
});

test('Debe rechazar un kilometraje de llegada inferior al de salida', () => {
  const { error } = contractSchema.validate({
    ...validContract,
    arrivalKms: 24000,
  });

  assert.ok(error);
});

test('Debe rechazar un kilometraje de salida negativo', () => {
  const { error } = contractSchema.validate({
    ...validContract,
    departureKms: -1,
  });

  assert.ok(error);
});

test('Debe rechazar un kilometraje de llegada negativo', () => {
  const { error } = contractSchema.validate({
    ...validContract,
    arrivalKms: -1,
  });

  assert.ok(error);
});

test('Debe rechazar kilómetros recorridos negativos', () => {
  const { error } = contractSchema.validate({
    ...validContract,
    kilometersTraveled: -1,
  });

  assert.ok(error);
});

test('Debe rechazar un nivel de combustible superior a 10', () => {
  const { error } = contractSchema.validate({
    ...validContract,
    fuelLevel: 11,
  });

  assert.ok(error);
});

test('Debe rechazar marcadores de daños fuera del rango permitido', () => {
  const { error } = contractSchema.validate({
    ...validContract,
    damageMarkers: [{ x: 120, y: 45 }],
  });

  assert.ok(error);
});

test('Debe rechazar coordenadas geográficas inválidas', () => {
  const { error } = contractSchema.validate({
    ...validContract,
    selectedLocation: {
      ...validContract.selectedLocation,
      latitude: 120,
    },
  });

  assert.ok(error);
});
