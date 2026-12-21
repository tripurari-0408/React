import React from 'react'
import { useParams } from 'react-router-dom'

function User() {
    const {User}  = useParams()
  return (
    <div bg-gray-600 text-white text-3xl>User: {User}</div>
  )
}

export default User