import styled from "../form/form.mudole.css"
import Nawbar from "../../component/Nawbar/Nawbar";
import { useState } from "react";
import { data } from "react-router-dom";



function Form() {
    const[change, setChange] = useState({
  title:"",
  data:"",
 age:"",
    });

    const handle = (e)=>{

        console.log(e.target.name,e.target.value);
        switch (e.target.name) {
            case "title":
            setChange({
                title:e.target.value
        })
                break;

                case "date":
                    setChange({
                       data:e.target.value 
                    })
                break; 

                  case "age":
                    setChange({
                        age:e.target.value
                    })
                break;
        }
    }
    console.log(change);


   let a = {name:"ali", age:23} 
   let b = {...a}
console.log(b);


return(

    <>
<Nawbar title="rrrr"/>

<div className="cap">
<div className="con">
    <h1>ساخت مقالات</h1>


    <div className="input">
        <label htmlFor="">عنوان</label>
        <input name="title" onChange={handle}  type="text" />
    </div>

    <div className="input">
        <label htmlFor="">تاریخ</label>
        <input name="date" onChange={handle}  type="text" />
  
    </div>
    <div className="input">
        <label htmlFor="">تاریخ</label>
        <input name="age" onChange={handle}  type="text" />
  
    </div>
 
</div>
</div>




</>
)



}

export default Form;