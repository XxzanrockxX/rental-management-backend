const fs = require('fs');
const path = require('path');

const logsDirectory = path.join(__dirname, '..', 'logs');

const writeLog = (fileName, message) => {
  try {
    fs.mkdirSync(logsDirectory, { recursive: true });

    const filePath = path.join(logsDirectory, fileName);
    const timestamp = new Date().toISOString();

    fs.appendFileSync(
      filePath,
      `[${timestamp}] ${message}\n`,
      'utf8',
    );
  } catch (error) {
    // Evitar que un fallo al escribir logs interrumpa la aplicación.
    return error;
  }

  return undefined;
};

const logger = {
  info: (message) => writeLog('request.log', message),
  error: (message) => writeLog('error.log', message),
};

module.exports = logger;
