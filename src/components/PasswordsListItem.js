import React from 'react'

const PasswordsListItem = ({listItem}) => {
  return (
    <li>{listItem.title}-{listItem.password}</li>
  )
}

export default PasswordsListItem
