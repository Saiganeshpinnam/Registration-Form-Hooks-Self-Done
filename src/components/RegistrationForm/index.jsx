import {useState} from 'react'
import './index.css'
const RegistrationForm = () => {
  const [firstName, setFirstName] = useState('')
  const [secondName, setSecondName] = useState('')
  const [showFirstNameError, setFirstNameError] = useState(false)
  const [showSecondNameError, setSecondNameError] = useState(false)
  const [isFormSubmitted, setIsFormSubmitted] = useState(false)
  const onChangingFirstName = event => {
    setFirstName(event.target.value)
  }
  const onChangingSecondName = event => {
    setSecondName(event.target.value)
  }
  const onBlurFirstName = event => {
    if (event.target.value === '') {
      setFirstNameError(true)
    } else {
      setFirstNameError(false)
    }
  }
  const onBlurSecondName = event => {
    if (event.target.value === '') {
      setSecondNameError(true)
    } else {
      setSecondNameError(false)
    }
  }
  const onSubmitData = event => {
    event.preventDefault()

    if (firstName === '') {
      setFirstNameError(true)
    } else {
      setFirstNameError(false)
    }

    if (secondName === '') {
      setSecondNameError(true)
    } else {
      setSecondNameError(false)
    }

    if (firstName === '' || secondName === '') {
      return
    }

    setIsFormSubmitted(true)
  }
  const showFormSubmission = () => (
    <form className="elements-container" onSubmit={onSubmitData}>
      <label className="label-text" htmlFor="first-name">
        FIRST NAME
      </label>
      <input
        type="text"
        className="input-element"
        placeholder="First name"
        onChange={onChangingFirstName}
        onBlur={onBlurFirstName}
        id="first-name"
      />
      {showFirstNameError && <p className="required-text">Required</p>}
      <label className="label-text" htmlFor="last-name">
        LAST NAME
      </label>
      <input
        type="text"
        className="input-element"
        placeholder="Last name"
        onChange={onChangingSecondName}
        onBlur={onBlurSecondName}
        id="last-name"
      />
      {showSecondNameError && <p className="required-text">Required</p>}
      <button type="submit" className="submit-btn">
        Submit
      </button>
    </form>
  )
  const changeSubmitStatus = () => {
    setIsFormSubmitted(false)
  }
  const showSuccessStatus = () => (
    <div className="elements-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/success-icon-img.png"
        alt="success"
        className="success-image"
      />
      <p className="success-text">Submitted Successfully</p>
      <button
        className="submit-another-res-btn"
        type="button"
        onClick={changeSubmitStatus}
      >
        Submit Another Response
      </button>
    </div>
  )
  return (
    <div className="bg-container">
      <h1 className="registration-heading">Registration</h1>
      <div className="registration-container">
        {isFormSubmitted ? showSuccessStatus() : showFormSubmission()}
      </div>
    </div>
  )
}

export default RegistrationForm
