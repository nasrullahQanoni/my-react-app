import { useParams } from "react-router-dom";
import Nawbar from "../../component/Nawbar/Nawbar";
import Footer from "../../component/Footer/Footer"
import ddd from "../../component/asset/image/nas.jpg"
import { Fragment, useEffect, useState } from "react";
import axios from "axios";
//
function Articlep(){
    const [article, setArticle]  = useState(null);
const params = useParams();
const id = params.id;
console.log("ID :", id);
useEffect(()=>{
axios
.get(`http://localhost:8080/article/${params.id}`)
.then((result)=>{
 setArticle(result.data)
})

.catch((error)=>{
    console.log(error);
})

}, [params.id])
    return(

        <Fragment>
  <Nawbar/>

  <img src={ddd}/>

        <p> ipsum dolor sit amet consectetur adipisicing elit. Similique ex ullam totam pariatur soluta expedita, reiciendis, eaque maiores repellat, saepe ea? Error dolor atque eveniet consequuntur eos illum, dolores reprehenderit.</p>
        <Footer/>
        </Fragment>
    )
}
export default Articlep;