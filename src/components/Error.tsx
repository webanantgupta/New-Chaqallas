import backgroundImage from "../assets/error_background.png"
import image_404 from "../assets/404_image.png"
 
const Error = () =>{
    return <div className="error_container">

<img src={backgroundImage} alt="image" className="error_background"/>
<img src={image_404} alt="404 image" className="error_404" />
    </div>
}

export default Error;