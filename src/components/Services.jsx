const services = [
  { icone: '✈️', titre: "Billets d'avion", texte: "Trouvez le meilleur tarif pour votre destination." },
  { icone: '🛂', titre: 'Assistance visa', texte: "Nous vous guidons dans toutes vos démarches de visa." },
  { icone: '💱', titre: 'Change de devises', texte: "Échangez vos devises au meilleur taux." },
  { icone: '🧳', titre: 'Accompagnement voyage', texte: "Un suivi personnalisé avant et pendant votre voyage." },
]

function Services() {
  return (
    <section id="services" className="services">
      <h2>Nos services</h2>
      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.titre}>
            <div className="service-icone">{service.icone}</div>
            <h3>{service.titre}</h3>
            <p>{service.texte}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services