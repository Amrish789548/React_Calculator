import './App.css';
import AppName from './Components/AppName';
import Input from './Components/Input';
import ButtonContainer from './Components/buttonContainer';
import { useState } from "react";
function App(){
  const [calval,setCalval] = useState(0);

  let handleOnButtonClicked=(buttonName)=>{
    console.log(`the button is clicked ${buttonName}`);
    if(buttonName==="Ac"){
      setCalval("");
    }else if(buttonName==="="){
      let result = eval(calval);
      setCalval(result);
    }else{
      let value=calval+buttonName;
      setCalval(value);
    }
  }


  return<>
  <div className="calculatorApp">
   <AppName></AppName>
  <Input display={calval}></Input>
   <ButtonContainer  ClickBtn={handleOnButtonClicked}></ButtonContainer>
  </div>
  </>
}
export default App;