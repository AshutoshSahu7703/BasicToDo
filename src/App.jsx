import React, { useState } from 'react'

const App = () => {
  const [userName, setUserName] = useState("")
  const [imageUrl, setImageurl] = useState("")
  const [userRole, setUserRole] = useState("")
  const [description, setDescription] = useState("")
  const localData=JSON.parse(localStorage.getItem("allUsers")) || []
  const [allUsers, setAllUsers] = useState(localData)
  const submitHandler =(e)=>{
    e.preventDefault();
    const oldUsers= [...allUsers]
    oldUsers.push({userName,imageUrl,userRole,description})
    setAllUsers(oldUsers)
    localStorage.setItem("allUsers",JSON.stringify(oldUsers))
    setDescription("")
    setImageurl("")
    setUserName("")
    setUserRole("")
  }
  const removeHandler=(idx)=>{
     const copyUsers=[...allUsers]
     const cnf = confirm("Are you sure you want to delete this user?")
     if(cnf){
     copyUsers.splice(idx,1)
     }
     else{
      alert("User not deleted")
     }
     setAllUsers(copyUsers)
     localStorage.setItem("allUsers",JSON.stringify(copyUsers))
  }
  return (
    <div>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }}>
        <input 
        value={userName}
        onChange={(e)=>{
          setUserName(e.target.value)
        }}
        type="text" 
        placeholder='Enter Your Name' />
        <input 
        value={imageUrl}
        onChange={(e)=>{
          setImageurl(e.target.value)
        }}
        type="text" 
        placeholder='Image URL' />
        <input 
        value={userRole}
        onChange={(e)=>{
          setUserRole(e.target.value)
        }}
        type="text" 
        placeholder='Enter your Role' />
        <input 
        value={description}
        onChange={(e)=>{
          setDescription(e.target.value)
        }}
        type="text" 
        placeholder='Enter your Description' /><br />
        <button>Create User</button>
      </form>
      <div className="cards">
         {
          allUsers.map(function(elem,idx){
            return <div key={idx} className="card">
            <div id="image">
              <img src={elem.imageUrl} alt="" />
            </div>
            <h1>{elem.userName}</h1>
            <h2>{elem.userRole}</h2>
            <p>{elem.description}</p>
            <button onClick={()=>{
              removeHandler(idx);
            }} id='rem'>Remove</button>
         </div>
          })
         }
      </div>
    </div>
  )
}
export default App
