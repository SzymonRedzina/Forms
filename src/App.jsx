import { useState } from 'react'
import './App.css'

function App() {
  const [imie, setImie] = useState('')
  const [nazwisko, setNazwisko] = useState('')
  const [email, setEmail] = useState('')
  const [haslo, setHaslo] = useState('')
  const [potwierdzenieHasla, setPotwierdzenieHasla] = useState('')
  const [wiek, setWiek] = useState('')
  const [regulamin, setRegulamin] = useState(false)

  const [submittedData, setSubmittedData] = useState(null)

  const isFormValid = () => {
    return (
      imie.length >= 3 &&
      nazwisko.length >= 3 &&
      /\S+@\S+\.\S+/.test(email) &&
      haslo.length >= 6 &&
      potwierdzenieHasla === haslo &&
      wiek >= 12 &&
      regulamin
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isFormValid()) {
      setSubmittedData({ imie, nazwisko, email, haslo, wiek })

      // reset formularza
      setImie('')
      setNazwisko('')
      setEmail('')
      setHaslo('')
      setPotwierdzenieHasla('')
      setWiek('')
      setRegulamin(false)
    }
  }

  return (
    <section className="panelRejestracji">
      <div id="wysokosci">
        
        <div id="formularzRejestracji">
          <form onSubmit={handleSubmit}>
            

            <label htmlFor="imie">
              Imię {imie.length > 0 && imie.length < 3 && <span className="error">(min. 3 znaki)</span>}
            </label>
            <input
              required
              type="text"
              id="imie"
              value={imie}
              onChange={e => setImie(e.target.value)}
              className={imie.length > 0 && imie.length < 3 ? 'invalid' : ''}
            />

            <label htmlFor="nazwisko">
              Nazwisko {nazwisko.length > 0 && nazwisko.length < 3 && <span className="error">(min. 3 znaki)</span>}
            </label>
            <input
              required
              type="text"
              id="nazwisko"
              value={nazwisko}
              onChange={e => setNazwisko(e.target.value)}
              className={nazwisko.length > 0 && nazwisko.length < 3 ? 'invalid' : ''}
            />

            <label htmlFor="email">
              Email {email.length > 0 && !/\S+@\S+\.\S+/.test(email) && <span className="error">(niepoprawny)</span>}
            </label>
            <input
              required
              type="email"
              id="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className={email.length > 0 && !/\S+@\S+\.\S+/.test(email) ? 'invalid' : ''}
            />

            <label htmlFor="haslo">
              Hasło {haslo.length > 0 && haslo.length < 6 && <span className="error">(min. 6 znaków)</span>}
            </label>
            <input
              required
              type="password"
              id="haslo"
              value={haslo}
              onChange={e => setHaslo(e.target.value)}
              className={haslo.length > 0 && haslo.length < 6 ? 'invalid' : ''}
            />

            <label htmlFor="potwierdzenieHasla">
              Potwierdź hasło {potwierdzenieHasla && potwierdzenieHasla !== haslo && <span className="error">(nie pasuje)</span>}
            </label>
            <input
              required
              type="password"
              id="potwierdzenieHasla"
              value={potwierdzenieHasla}
              onChange={e => setPotwierdzenieHasla(e.target.value)}
              className={potwierdzenieHasla && potwierdzenieHasla !== haslo ? 'invalid' : ''}
            />

            <label htmlFor="wiek">
              Wiek {wiek > 0 && wiek < 12 && <span className="error">(min. 12 lat)</span>}
            </label>
            <input
              required
              type="number"
              id="wiek"
              min="12"
              value={wiek}
              onChange={e => setWiek(Number(e.target.value))}
              className={wiek > 0 && wiek < 12 ? 'invalid' : ''}
            />

            <label className="checkboxLabel" >
              Akceptuję regulamin
              <input
                type="checkbox"
                id="regulamin"
                
                checked={regulamin}
                onChange={e => setRegulamin(e.target.checked)}
              />
              
            </label>

            <button type="submit" disabled={!isFormValid()}>
              Zarejestruj się
            </button>
          </form>
        </div>

        <div id="podsumowanie">
          <h2>Podsumowanie</h2>
          {submittedData ? (
            <>
              <p><strong>Imię: </strong> {submittedData.imie}</p>
              <p><strong>Nazwisko: </strong> {submittedData.nazwisko}</p>
              <p><strong>Email: </strong> {submittedData.email}</p>
              <p><strong>Wiek: </strong> {submittedData.wiek}</p>
              <p><strong>Hasło: </strong> {submittedData.haslo ? '••••••' : ''}</p>
            </>
          ) : (
            <p>Formularz nie został jeszcze zatwierdzony</p>
          )}
        </div>
      </div>
    </section>
  )
}

export default App
