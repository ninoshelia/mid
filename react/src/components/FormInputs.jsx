import React from 'react'

const FormInputs = () => {
    
    const cardNumber = document.getElementById("form")


    const cardNumberRegex = /^4[0-9]{12}(?:[0-9]{3})?$/;
    const expMReg= /\d{2}$/;
    const expyReg= /\d{2}$/;
    const cvcRWgwx= /\d{3}$/;

    function validateCardNum(){
        if(!cardNumberRegex.test(cardNumber.value)){
            showError("Card Number incorrect")
        }
    }

  return (
    <>
    
    </>
  )
}

export default FormInputs