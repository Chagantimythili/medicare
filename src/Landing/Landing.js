import './Landing.css'
import{ Link} from"react-router-dom"
function Landing() {
    return (
        <>
        <h1 >Medicare</h1>
        <div className='left'>
        <Link to="Login"><button>Login</button></Link>{" "}
        <Link to="Register"><button>Register</button></Link>
        </div>
        
        </>
    )
}
export default Landing;