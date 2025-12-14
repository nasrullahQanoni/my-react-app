
import Nawbar from "./component/Nawbar/Nawbar";
import Footer from "./component/Footer/Footer";
import Home from "./pages/Home/home";
import { Route, Routes } from "react-router-dom";
import About from "./pages/about us/about";
import Articlep from "./pages/articlepage/ArticlePage";
import Form from "./pages/form/form";
function App() {
    return(
        <div className="styled.header">
            

<Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/articlepage/:id" element={<Articlep/>}/>
    <Route path="/form" element={<Form/>}/>

    

</Routes>
          
        </div>
    )
}

export default App;




















