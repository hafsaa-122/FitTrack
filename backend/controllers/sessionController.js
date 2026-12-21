
const Session = require('../models/Session');

// Données de test en mémoire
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

// Validation des données d'une séance
const validateSession = (activite, date, duree, intensite) => {
  if (!activite || !activite.trim()) {
    return false;
  }

  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }

  const [year, month, day] = date.split('-').map(Number);
  const dateSaisie = new Date(year, month - 1, day);

  if (
    dateSaisie.getFullYear() !== year ||
    dateSaisie.getMonth() !== month - 1 ||
    dateSaisie.getDate() !== day
  ) {
    return false;
  }

  const aujourdHui = new Date();
  aujourdHui.setHours(0, 0, 0, 0);

  if (dateSaisie > aujourdHui) {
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

// Récupérer toutes les séances
const getAllSessions = (req, res) => {
  res.status(200).json(sessions);
};

// Récupérer une séance par son ID
const getSessionById = (req, res) => {
  const session = sessions.find((s) => s.id === req.params.id);

  if (!session) {
    return res.status(404).json({
      message: 'Séance introuvable'
    });
  }

  res.status(200).json(session);
};

// Ajouter une séance
const addSession = (req, res) => {
  const { activite, date, duree, intensite, commentaire } = req.body;

  if (!validateSession(activite, date, duree, intensite)) {
    return res.status(400).json({
      message: 'Données invalides : vérifiez les champs et la date'
    });
  }

  const nouvelleSession = new Session(
    Date.now().toString(),
    activite.trim(),
    date,
    duree,
    intensite,
    commentaire
  );

  sessions.push(nouvelleSession);

  res.status(201).json(nouvelleSession);
};


const updateSession = (req, res) => {
  const index = sessions.findIndex((s) => s.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({
      message: 'Séance introuvable'
    });
  }

  const { activite, date, duree, intensite, commentaire } = req.body;

  if (!validateSession(activite, date, duree, intensite)) {
    return res.status(400).json({
      message: 'Données invalides : vérifiez les champs et la date'
    });
  }

  sessions[index] = new Session(
    req.params.id,
    activite.trim(),
    date,
    duree,
    intensite,
    commentaire
  );

  res.status(200).json(sessions[index]);
};


const deleteSession = (req, res) => {
  const index = sessions.findIndex((s) => s.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({
      message: 'Séance introuvable'
    });
  }

  const deleted = sessions.splice(index, 1);

  res.status(200).json({
    message: 'Séance supprimée avec succès',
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
