
import { Link } from 'react-router-dom';
import styled from './Article.module.css'
import kkk from './nas.jpg' 
function Article(props){

    return(
        <div className={styled.Article}>
   
          <img src={kkk}/>
        
           
        <h4>{props.article.title}</h4>
           
          <h5>خواندن {props.article.time} دقیقه ای</h5>
        </div>
    )
}

export default Article;