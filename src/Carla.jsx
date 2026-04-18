import './Carla.css'
import Uac from './Uac.jsx'
function Carla() {
    return (
        <>
        <div> 
            <h1 className="myclass">Hello World</h1>
        </div>
        <hr/>
        <div>
            <Uac username="Carla"/>
            <Uac>
                <h3>This inside children</h3>
                <h4>Another line</h4>
                <h4>Next line</h4>
            </Uac>
        </div>
        </>
    )
}
export default Carla