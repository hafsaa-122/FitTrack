const express = require('express');

const router = express.Router();

const {
  getAllSessions,
  getSessionById,
  addSession,
  updateSession,
  deleteSession
} = require('../controllers/sessionController');


router.get('/', getAllSessions);


router.get('/:id', getSessionById);

router.post('/', addSession);


router.put('/:id', updateSession);


router.delete('/:id', deleteSession);

module.exports = router;