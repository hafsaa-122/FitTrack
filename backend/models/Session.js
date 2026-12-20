
class Session {
  constructor(id, activite, date, duree, intensite, commentaire) {
    this.id = id;
    this.activite = activite;
    this.date = date;
    this.duree = duree;
    this.intensite = intensite;
    this.commentaire = commentaire || '';
  }
}

module.exports = Session;
