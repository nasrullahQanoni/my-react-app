import Nawbar from "../../component/Nawbar/Nawbar";
import styled from "./about.module.css"
import ddd from "../../component/asset/image/nas.jpg"
function About(){
    return(
       <div>
            <Nawbar />
         <div className={styled.style}>
            <h1>about us</h1>
<p>Lorem ipsum dolor 
    sit amet consectetur adipisicing 
    elit. Commodi aspernatur at consequun
    tur, veniam fuga dolorum illo molestias rem, 
    dolor ad, porro repudiandae pariatur reprehenderit.
     Quis atque mollitia cupid
    itate a perferendis.</p>

    <h3>ما در کجا فعالیت داریم</h3>

 <img src={ddd}/>
        </div>
       </div>
    )
}

export default About;