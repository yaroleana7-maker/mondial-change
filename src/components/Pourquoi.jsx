const raisons = [
  { titre: "Rapidité", texte: "Vos demandes sont traitées sans attente inutile." },
  { titre: "Transparence", texte: "Des tarifs clairs, sans frais cachés." },
  { titre: "Accompagnement", texte: "Une équipe disponible avant, pendant et après le voyage." },
]

function Pourquoi() {
  return (
    <section id="pourquoi" className="pourquoi">
      <h2>Pourquoi nous choisir</h2>
      <div className="pourquoi-grid">
        {raisons.map((raison) => (
          <div className="pourquoi-item" key={raison.titre}>
            <h3>{raison.titre}</h3>
            <p>{raison.texte}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Pourquoi