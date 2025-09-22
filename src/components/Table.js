
import React from 'react'

function Table({users, deleteUser, updateUser, handleUpdatedName}) {
  return (
  <table className='myTable'>
    <caption>My Table</caption>
    <thead>
        <tr>
            <th>Full Name</th>
            <th>Job Title</th>
            <th>Company</th>
            <th>Delete User</th>
        </tr>
    </thead>
    <tbody>

     {users.map((user, index) => (
        <tr key={index}>
            <td>{user.name}</td>
            <td>{user.jobTitle}</td>
            <td>{user.companyName}</td>
            <td><button onClick={() => deleteUser(user.id)}>Delete</button></td>
            <td>

                <input 
                onChange={(e) => handleUpdatedName(e.target.value)} placeholder='Enter New Name'></input>
                <button onClick={(e) => updateUser(user)} >UpdateUser</button>
            </td>
        </tr>
     ))}
    </tbody>
  </table>
     
  )
}

export default Table;

   //<table> 
    //<caption>My Table</caption>
    //<thead>
       // <tr>
            //<th>Full Name</th>
            //<th>Job Title</th>
            //<th>Company</th>
       // </tr>
    //</thead>
    //<tbody>
     //{users.map(user => {
      // <tr>
       // <td>{user.name}</td>
       // <td></td>
       //</tr>
     //})}
    //</tbody>
    //</table>

    //);
//}