import React from 'react'
import CardComponent from '../component/CardComponent'

const CardPage = () => {
  return (
    <div>
      <div className='row g-4'>
        <div className='col-md-4'>
          <CardComponent
            title="Лягушечка 1"
            imageUrl={`${process.env.PUBLIC_URL}/images/lag1.jpg`}
            desctiption="Это самая крутая лягушечка номер 1"
            imageALT="Лягушечка 1" />
        </div>
        <div className='col-md-4'>
          <CardComponent
            title="Лягушечка 2"
            imageUrl={`${process.env.PUBLIC_URL}/images/lag2.jpg`}
            desctiption="Это самая крутая лягушечка номер 2"
            imageALT="Лягушечка 2" />
        </div>
        <div className='col-md-4'>
          <CardComponent
            title="Лягушечка 3"
            imageUrl={`${process.env.PUBLIC_URL}/images/lag3.jpg`}
            desctiption="Это самая крутая лягушечка номер 3"
            imageALT="Лягушечка 3" />
        </div>
      </div>
    </div>
  )
}

export default CardPage