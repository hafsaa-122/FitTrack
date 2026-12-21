
const Session = require('../models/Session');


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


const getAllSessions = async (req, res) => {
  try {
    const sessions = await Session.find();
    res.status(200).json(sessions);
  } catch (error) {
    res.status(500).json({
      message: 'Erreur lors de la récupération des séances'
    });
  }
};


const getSessionById = async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);

    if (!session) {
      return res.status(404).json({
        message: 'Séance introuvable'
      });
    }

    res.status(200).json(session);
  } catch (error) {
    res.status(500).json({
      message: 'Erreur lors de la récupération de la séance'
    });
  }
};


const addSession = async (req, res) => {
  try {
    const { activite, date, duree, intensite, commentaire } = req.body;

    if (!validateSession(activite, date, duree, intensite)) {
      return res.status(400).json({
        message: 'Données invalides'
      });
    }

    const nouvelleSession = new Session({
      activite: activite.trim(),
      date,
      duree,
      intensite,
      commentaire
    });

    const sessionEnregistree = await nouvelleSession.save();

    res.status(201).json(sessionEnregistree);
  } catch (error) {
    res.status(500).json({
      message: 'Erreur lors de l’ajout de la séance'
    });
  }
};


const updateSession = async (req, res) => {
  try {
    const { activite, date, duree, intensite, commentaire } = req.body;

    if (!validateSession(activite, date, duree, intensite)) {
      return res.status(400).json({
        message: 'Données invalides'
      });
    }

    const sessionModifiee = await Session.findByIdAndUpdate(
      req.params.id,
      {
        activite: activite.trim(),
        date,
        duree,
        intensite,
        commentaire
      },
      { new: true, runValidators: true }
    );

    if (!sessionModifiee) {
      return res.status(404).json({
        message: 'Séance introuvable'
      });
    }

    res.status(200).json(sessionModifiee);
  } catch (error) {
    res.status(500).json({
      message: 'Erreur lors de la modification de la séance'
    });
  }
};


const deleteSession = async (req, res) => {
  try {
    const sessionSupprimee = await Session.findByIdAndDelete(req.params.id);

    if (!sessionSupprimee) {
      return res.status(404).json({
        message: 'Séance introuvable'
      });
    }

    res.status(200).json({
      message: 'Séance supprimée avec succès'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Erreur lors de la suppression de la séance'
    });
  }
};

module.exports = {
  getAllSessions,
  getSessionById,
  addSession,
  updateSession,
  deleteSession
};
