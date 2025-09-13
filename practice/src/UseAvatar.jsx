import "./UseAvatar.css"
function UseAvatar(Use)
{
    return(
        <div className="container">
            <img src="Rapunzel.jpeg" className="img"/>
            <p className="name">{Use.name}</p>
            <p>Course:{Use.courseName}</p>
            <p>Roll No:{Use.rollNo}</p>
            <p>Blood Group:{Use.blood}</p>
            <p>DOB:{Use.dob}</p>
        </div>
    )
}
export default UseAvatar;