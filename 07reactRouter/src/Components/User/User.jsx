import { useParams } from 'react-router-dom'

function User() {
  const { user } = useParams();
  return (
    <div className="bg-gray-600 text-white text-3xl">User: {user}</div>
  )
}

export default User