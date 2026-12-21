
const Session = require('../models/Session');

let sessions = [
  new Session(
    '1',
    'Course',
    '2026-12-21',
    30,
    'moyenne',
    'Bonne séance'
  ),
  new Session(
    '2',
    'Natation',
    '2026-12-22',
    45,
    'élevée',
    'Très bien'
  ),
  new Session(
    '3',
    'Musculation',
    '2026-12-23',
    60,
    'moyenne',
    'Bonne progression'
  )
];


const getAllSessions = (req, res) => {
  res.json(sessions);
};


const getSessionById = (req, res) => {
  const session = sessions.find(s => s.id === req.params.id);

  if (!session) {
    return res.status(404).json({
      message: 'Session non trouvée'
    });
  }

  res.json(session);
};


const addSession = (req, res) => {
  const { activite, date, duree, intensite, commentaire } = req.body;

  if (!activite || !date || !Number.isInteger(duree) || duree <= 0 || !intensite) {
    return res.status(400).json({
      message: 'Données invalides'
    });
  }

  const newSession = new Session(
    Date.now().toString(),
    activite,
    date,
    duree,
    intensite,
    commentaire
  );

  sessions.push(newSession);

  res.status(201).json(newSession);
};


const updateSession = (req, res) => {
  const index = sessions.findIndex(s => s.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({
      message: 'Session non trouvée'
    });
  }

  const { activite, date, duree, intensite, commentaire } = req.body;

  if (!activite || !date || !Number.isInteger(duree) || duree <= 0 || !intensite) {
    return res.status(400).json({
      message: 'Données invalides'
    });
  }

  sessions[index] = {
    ...sessions[index],
    activite,
    date,
    duree,
    intensite,
    commentaire
  };

  res.json(sessions[index]);
};


const deleteSession = (req, res) => {
  const index = sessions.findIndex(s => s.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({
      message: 'Session non trouvée'
    });
  }

  const deleted = sessions.splice(index, 1);

  res.json({
    message: 'Session supprimée',
    session: deleted[0]
  });
};

module.exports = {
  getAllSessions,
  getSessionById,
  addSession,
  updateSession,
  deleteSession
};
