const ButtonContainer=({ ClickBtn})=>{
     let buttons=[
        "Ac","1","2","3","4","5","6","7","8","9","0","00",".","+","-","*","/","="
    ]
    return<>
   
     <div className="buttonContainer">
        {buttons.map((button)=><button
        onClick={()=> ClickBtn(button)}>{button}</button>)}
    </div>
    </>
}
export default ButtonContainer;