const test = require('node:test');
const assert = require('node:assert/strict');

const { vehicleSchema } = require('../utils/vehicle.validation');

const validVehicle = {
  plate: 'ABC1234',
  brand: 'Toyota',
  model: 'Hilux',
  year: 2023,
  color: 'Blanco',
  chassis: 'CHASISPRUEBA123',
  engine: 'MOTORPRUEBA123',
};

test('Debe aceptar un vehículo con datos válidos', () => {
  const { error } = vehicleSchema.validate(validVehicle);

  assert.equal(error, undefined);
});

test('Debe rechazar una placa con menos de 5 caracteres', () => {
  const { error } = vehicleSchema.validate({
    ...validVehicle,
    plate: 'ABC',
  });

  assert.ok(error);
});

test('Debe convertir la placa a mayúsculas', () => {
  const { value, error } = vehicleSchema.validate({
    ...validVehicle,
    plate: 'abc1234',
  });

  assert.equal(error, undefined);
  assert.equal(value.plate, 'ABC1234');
});

test('Debe rechazar un vehículo sin marca', () => {
  const { error } = vehicleSchema.validate({
    ...validVehicle,
    brand: '',
  });

  assert.ok(error);
});

test('Debe rechazar un vehículo sin modelo', () => {
  const { error } = vehicleSchema.validate({
    ...validVehicle,
    model: '',
  });

  assert.ok(error);
});

test('Debe rechazar un año anterior a 1900', () => {
  const { error } = vehicleSchema.validate({
    ...validVehicle,
    year: 1899,
  });

  assert.ok(error);
});

test('Debe rechazar un año posterior al siguiente año calendario', () => {
  const { error } = vehicleSchema.validate({
    ...validVehicle,
    year: new Date().getFullYear() + 2,
  });

  assert.ok(error);
});

test('Debe rechazar un año que no sea entero', () => {
  const { error } = vehicleSchema.validate({
    ...validVehicle,
    year: 2023.5,
  });

  assert.ok(error);
});

test('Debe convertir chasis y motor a mayúsculas', () => {
  const { value, error } = vehicleSchema.validate({
    ...validVehicle,
    chassis: 'chasis123',
    engine: 'motor123',
  });

  assert.equal(error, undefined);
  assert.equal(value.chassis, 'CHASIS123');
  assert.equal(value.engine, 'MOTOR123');
});

test('Debe establecer el vehículo como activo por defecto', () => {
  const { value, error } = vehicleSchema.validate(validVehicle);

  assert.equal(error, undefined);
  assert.equal(value.isActive, true);
});

test('Debe aceptar un vehículo inactivo', () => {
  const { value, error } = vehicleSchema.validate({
    ...validVehicle,
    isActive: false,
  });

  assert.equal(error, undefined);
  assert.equal(value.isActive, false);
});
