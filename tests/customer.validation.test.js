const test = require('node:test');
const assert = require('node:assert/strict');

const { customerSchema } = require('../utils/customer.validation');

const validCustomer = {
  nationalId: '9999999999',
  fullName: 'Cliente de Prueba',
  address: 'Dirección de prueba, Manta',
  email: 'cliente@advance.com',
  phone: '0999999999',
  workReference: 'Empresa de prueba',
  workReferencePhone: '0998888888',
  personalReference: 'Referencia de prueba',
  personalReferencePhone: '0997777777',
};

test('Debe aceptar un cliente con datos válidos', () => {
  const { error } = customerSchema.validate(validCustomer);

  assert.equal(error, undefined);
});

test('Debe rechazar una cédula que no tenga 10 dígitos', () => {
  const { error } = customerSchema.validate({
    ...validCustomer,
    nationalId: '12345',
  });

  assert.ok(error);
});

test('Debe rechazar un nombre con menos de 3 caracteres', () => {
  const { error } = customerSchema.validate({
    ...validCustomer,
    fullName: 'AB',
  });

  assert.ok(error);
});

test('Debe rechazar un nombre vacío', () => {
  const { error } = customerSchema.validate({
    ...validCustomer,
    fullName: '',
  });

  assert.ok(error);
});

test('Debe rechazar un correo electrónico inválido', () => {
  const { error } = customerSchema.validate({
    ...validCustomer,
    email: 'correo-invalido',
  });

  assert.ok(error);
});

test('Debe convertir el correo electrónico a minúsculas', () => {
  const { value, error } = customerSchema.validate({
    ...validCustomer,
    email: 'CLIENTE@ADVANCE.COM',
  });

  assert.equal(error, undefined);
  assert.equal(value.email, 'cliente@advance.com');
});

test('Debe rechazar un cliente sin dirección', () => {
  const { error } = customerSchema.validate({
    ...validCustomer,
    address: '',
  });

  assert.ok(error);
});

test('Debe rechazar un cliente sin teléfono', () => {
  const { error } = customerSchema.validate({
    ...validCustomer,
    phone: '',
  });

  assert.ok(error);
});

test('Debe aceptar referencias opcionales vacías', () => {
  const { error } = customerSchema.validate({
    ...validCustomer,
    workReference: '',
    workReferencePhone: '',
    personalReference: '',
    personalReferencePhone: '',
  });

  assert.equal(error, undefined);
});

test('Debe eliminar espacios al inicio y al final de los campos', () => {
  const { value, error } = customerSchema.validate({
    ...validCustomer,
    fullName: '  Cliente de Prueba  ',
    email: '  CLIENTE@ADVANCE.COM  ',
  });

  assert.equal(error, undefined);
  assert.equal(value.fullName, 'Cliente de Prueba');
  assert.equal(value.email, 'cliente@advance.com');
});
