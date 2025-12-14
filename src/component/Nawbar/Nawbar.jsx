import styled from './nawbar.module.css';
import { Link } from "react-router-dom";
function Nawbar(props){


    return(
     <div className="container">
        <div className={styled.header}>
          
          <ul>
          <h3>{props.title}</h3>
          
              <li>
                <Link to="/">لیست مقالات</Link>
                </li>



               
              <li> 
                   <Link to="/articlepage">مقالات جدید</Link>
              </li>

              




              <li>
              <Link to="/about"> درباره ما</Link>
                </li>
  
                <li>
                <Link to="/form">ثبت نام</Link>
                </li>

          </ul>
        </div>
     </div>
    )
}

export default Nawbar;