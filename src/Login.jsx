const User=({user})=>{
    return (
        <div style={{border:"1px solid pink",background:"yellow",borderRadius:"20px",padding:"30px"}}> 
            <h1 style={{background:"pink",borderRadius:"10px", padding:"20px"}}>{user.name}</h1>
            <h1>{user.age}</h1>
            <h1>{user.email}</h1>
        </div>
    )
}

export default User;