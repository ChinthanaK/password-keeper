import React from 'react'
import PasswordsListItem from './PasswordsListItem'


const PasswordsList = (props) => {
    
  return (
    <div>
        <p>All passwords</p>
        <ul>
        {props.list.map((listItem, index) =>{
            return <PasswordsListItem key={index} listItem={listItem}/>
        })}
    </ul>
    </div>
  )
}

export default PasswordsList
