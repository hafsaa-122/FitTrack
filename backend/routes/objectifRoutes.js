const express = require('express');

const router = express.Router();

const {
  getObjectif,
  updateObjectif
} = require('../controllers/objectifController');


router.get('/', getObjectif);


router.put('/', updateObjectif);

module.exports = router;