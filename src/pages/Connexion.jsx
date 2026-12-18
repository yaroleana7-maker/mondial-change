import { useState } from 'react'

function Connexion() {
  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')

  function envoyer(e) {
    e.preventDefault()
    console.log('Connexion avec :', email)
  }

  return (
    <section className="auth">
      <h2>Connexion</h2>
      <form onSubmit={envoyer}>
        <label>Adresse e-mail</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Mot de passe</label>
        <input
          type="password"
          value={motDePasse}
          onChange={(e) => setMotDePasse(e.target.value)}
          required
        />

        <button type="submit" className="hero-button">Se connecter</button>
      </form>
    </section>
  )
}

export default Connexion