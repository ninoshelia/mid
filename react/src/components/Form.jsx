import React from 'react'

const Form = () => {


     
    
  return (
    <>
    <h3>Cardholder name</h3>
    <input className='name'  type="text" placeholder='e.g Jane Appleased'/>
    <h3>Card Number</h3>
    <input className='cardNumber' />
    <h3>Exp. date (MM/YY)</h3>
    <input  className="expMonth" placeholder='MM' />
    <input  className="expYear" placeholder='YY' />
    <input  className="cvc" placeholder='e.g. 123' />
    <button className='confirmBtn'>Confirm</button>

    </>
  )
}

export default Form