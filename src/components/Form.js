import React from 'react'

export default function Form({
  postUsers, 
  handleName, 
  handleJobTitle, 
  handleCompanyName
}) {
  return (
    <form onSubmit={(e) => postUsers(e)} className="myForm">
      <h3>Post New User</h3>
<label>Name</label>
<input onChange={(e) => handleName(e.target.value)}/>
<label>Job Title</label>
<input onChange={(e) => handleJobTitle(e.target.value)}/>
<label>Company</label>
<input onChange={(e) => handleCompanyName(e.target.value)} />
<button>Submit</button>
    </form>
  )
}