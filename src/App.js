import { useState } from "react";
import InputForm from "./components/InputForm";
import PasswordsList from "./components/PasswordsList";

function App() {
  const [list,setList] = useState([]);
  const addPasswordHandler = (addPassword) =>{
       setList((prevList) =>{
        return [
          ...prevList,
          addPassword
        ]
       })
    }
  return (
    <div className="App">
     <InputForm onAdd = {addPasswordHandler} />
     <PasswordsList list ={list}/>
    </div>
  );
}

export default App;
