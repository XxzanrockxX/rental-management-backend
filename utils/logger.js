const fs = require('fs');
const path = require('path');

const logsDirectory = path.join(__dirname, '..', 'logs');

const writeLog = (fileName, message) => {
  try {
    // Crear la carpeta de logs si todavía no existe.
    fs.mkdirSync(logsDirectory, { recursive: true });

    const filePath = path.join(logsDirectory, fileName);
    const timestamp = new Date().toISOString();

    fs.appendFileSync(
      filePath,
      `[${timestamp}] ${message}\n`,
      'utf8',
    );
  } catch (error) {
    console.error('Error al escribir el registro:', error.message);
  }
};

const logger = {
  info: (message) => writeLog('request.log', message),
  error: (message) => writeLog('error.log', message),
};

module.exports = logger;
