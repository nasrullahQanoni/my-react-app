import Article from "../../component/Article/Article";
import Nawbar from "../../component/Nawbar/Nawbar";
import styled from './home.module.css'
import {useEffect,useState} from 'react'
import axios from "axios";
import Footer from "../../component/Footer/Footer"
import { Link } from "react-router-dom";
// import Article1 from "../articlepage/artticlepage";

function Home(){
    const [article, setArticle] = useState([]);

    useEffect(()=>{
    axios
    .get("http://localhost:8080/article")
    .then((result)=>{
         setArticle(result.data)

    })
    .catch((error)=>{
    
    });

    },[])


    return(
  
    <div className={styled.Home}>
        <Nawbar />
        {/* <Article/> */}
   
         
         <h3>مقالات جدید</h3>
        
<div className={styled.ggg}>

{
article.map(article => 
    (
               <Link to={`Articlep}`}>
                   <Article key={article.id} article={article}/>
                </Link>
               )
                )
              }
            </div> 
         <div>
            <Footer/>
         </div>
       </div>
    );
}
export default Home;

