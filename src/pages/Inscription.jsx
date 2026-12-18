import { useState } from 'react'
import { Link } from 'react-router-dom'

function Inscription() {
  const [nom, setNom] = useState('')
  const [email, setEmail] = useState('')
  const [telephone, setTelephone] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [erreur, setErreur] = useState('')

  function envoyer(e) {
    e.preventDefault()

    if (motDePasse.length < 8) {
      setErreur('Le mot de passe doit contenir au moins 8 caractères.')
      return
    }
    if (motDePasse !== confirmation) {
      setErreur('Les deux mots de passe ne sont pas identiques.')
      return
    }

    setErreur('')
    console.log('Inscription de :', nom, email, telephone)
  }

  return (
    <section className="auth">
      <h2>Créer un compte</h2>
      <form onSubmit={envoyer}>
        <label>Nom complet</label>
        <input value={nom} onChange={(e) => setNom(e.target.value)} required />

        <label>Adresse e-mail</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Téléphone</label>
        <input
          type="tel"
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
          required
        />

        <label>Mot de passe</label>
        <input
          type="password"
          value={motDePasse}
          onChange={(e) => setMotDePasse(e.target.value)}
          required
        />

        <label>Confirmer le mot de passe</label>
        <input
          type="password"
          value={confirmation}
          onChange={(e) => setConfirmation(e.target.value)}
          required
        />

        {erreur && <p className="erreur">{erreur}</p>}

        <button type="submit" className="hero-button">S'inscrire</button>
      </form>

      <p className="auth-lien">
        Vous avez déjà un compte ? <Link to="/connexion">Se connecter</Link>
      </p>
    </section>
  )
}

export default Inscription