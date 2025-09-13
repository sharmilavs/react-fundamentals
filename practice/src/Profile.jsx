function Profile(){
const name="Sharmila"
const age=19
const isStudent=true
{
    return(
        <div>
            <p>name={name}</p>
            <p>My age:{age}</p>
            <p>{isStudent===true?"I am a student":"I'm not a student"}</p>  
        </div>
    )
}
}
export default  Profile;