//Using the Houses API, or any open API of your choice you can find online, 
// create a single page that allows for all 4 CRUD operations to be performed on a resource from the API.
//Create a React component (or more, if needed) to represent the resource.
//Make all forms and other necessary UI pieces their own components as reasonable.

import './App.css'; 
import Table from './components/Table'; 
import { useState, useEffect } from 'react'; 
import Form from './components/Form'; 

function App() { const MOCK_API_URL = 'https://68cc8174716562cf5077abe5.mockapi.io/users'; 

  const [users, setUsers] = useState([]); 
  const [newUser, setNewUser] = useState({ name: '', jobTitle: '', companyName: '', }); 
  const [updatedName, setUpdatedName] = useState('') 

  function handleUpdatedName(updatedNameValue) 
  { console.log(updatedNameValue) 
    setUpdatedName(updatedNameValue) } 
  
    function handleName(nameValue) 
    { setNewUser({ 
      ...newUser, 
      name: nameValue, 
    }); 
  } 

  function handleJobTitle(jobValue)
   { setNewUser({ ...newUser, jobTitle: jobValue, }); } 

  function handleCompanyName(companyValue) 
  { setNewUser({ ...newUser, companyName: companyValue, }); } 
  useEffect(() => { getUsers(); }, []);
   // GET users 
   const getUsers = () => { 
    fetch(MOCK_API_URL) 
    .then((data) => data.json()) 
    .then((data) => setUsers(data)); }; 
   
   // POST user 
   const postUsers = (e) => { e.preventDefault(); 
    fetch(MOCK_API_URL, { method: 'POST', 
      headers: { 'Content-Type': 'application/json' }, 
      body: JSON.stringify(newUser), }).then(() => getUsers()); }; 
      
  // DELETE user 
  const deleteUser = (id) => { console.log('Deleting user with id:', id); 
    fetch(`${MOCK_API_URL}/${id}`, { method: 'DELETE',

     }).then(() => getUsers()); }; 
     
     //UPDATE user 

     const updateUser = (user) => { 
      console.log('Updating user name...') 

      const updatedUser = {...user, name: updatedName} ;
      
      fetch(`${MOCK_API_URL}/${user.id}`,  { 
        method: 'PUT', 
        headers: {'Content-Type': 'application/json'}, 
        body: JSON.stringify(updatedUser)
       }).then(() => getUsers()) } 
        
        return ( 
        <div className="App"> 
        <Form 
        postUsers={postUsers} 
        handleName={handleName} 
        handleJobTitle={handleJobTitle} 
        handleCompanyName={handleCompanyName} 
        /> 
        <Table 
        handleUpdatedName={handleUpdatedName} 
        updateUser={updateUser} 
        deleteUser={deleteUser} 
        users={users} 
        /> 
        </div> ); } 
        export default App;