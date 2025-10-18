// next.config.js
const path = require('path');

module.exports = {
  // Правильно указываем корень проекта
  outputFileTracingRoot: path.join(__dirname),
  
  // Опционально: включить standalone-режим
  output: 'standalone',
  
  // Разрешить внешние изображения (для изображений с freepik и placehold)
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.freepik.com',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
    ],
  },
};