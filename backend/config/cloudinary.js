const cloudinary = require('cloudinary').v2;

cloudinary.config({ 
  cloud_name: 'dkgzml8ss', 
  api_key: '462439482713763', 
  api_secret: 'Z1Zpgua1eCHJTlJv3qumx-ZdJ-g'
});

module.exports = cloudinary;