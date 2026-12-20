
const Session = require('../models/Session');

let sessions = [
  new Session('1', 'Course', '2026-12-15', 30, 'moyenne', 'Bonne séance'),
  new Session('2', 'Natation', '2026-12-16', 45, 'élevée', 'Très bien')
];

const getAllSessions = (req, res) => {
  res.json(sessions);
};

const getSessionById = (req, res) => {
  const session = sessions.find(s => s.id === req.params.id);

  if (!session) {
    return res.status(404).json({ message: 'Session non trouvée' });
  }

  res.json(session);
};

const addSession = (req, res) => {
  const { activite, date, duree, intensite, commentaire } = req.body;

  if (!validateSession(activite, date, duree, intensite)) {
  return res.status(400).json({ message: 'Données invalides' });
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
    return res.status(404).json({ message: 'Session non trouvée' });
  }

  const { activite, date, duree, intensite, commentaire } = req.body;

  if (!validateSession(activite, date, duree, intensite)) {
  return res.status(400).json({ message: 'Données invalides' });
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
const validateSession = (activite, date, duree, intensite) => {
  if (!activite || !activite.trim()) {
    return false;
  }

  if (!date || isNaN(Date.parse(date))) {
    return false;
  }

  if (new Date(date) > new Date()) {
    return false;
  }

  if (!Number.isInteger(duree) || duree <= 0) {
    return false;
  }

  if (!['faible', 'moyenne', 'élevée'].includes(intensite)) {
    return false;
  }

  return true;
};

const deleteSession = (req, res) => {
  const index = sessions.findIndex(s => s.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: 'Session non trouvée' });
  }

  const deleted = sessions.splice(index, 1);

  res.json({ message: 'Session supprimée', session: deleted[0] });
};

module.exports = {
  getAllSessions,
  getSessionById,
  addSession,
  updateSession,
  deleteSession
};
