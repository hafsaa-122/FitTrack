const Objectif = require('../models/Objectif');

let objectif = new Objectif(150);

// عرض الهدف الأسبوعي
const getObjectif = (req, res) => {
  res.json(objectif);
};

// إضافة أو تعديل الهدف الأسبوعي
const updateObjectif = (req, res) => {
  const { dureeHebdomadaire } = req.body;

  if (
    !Number.isInteger(dureeHebdomadaire) ||
    dureeHebdomadaire <= 0
  ) {
    return res.status(400).json({
      message: 'La durée hebdomadaire doit être un entier positif'
    });
  }

  objectif = new Objectif(dureeHebdomadaire);

  res.json({
    message: 'Objectif mis à jour avec succès',
    objectif
  });
};

module.exports = {
  getObjectif,
  updateObjectif
};