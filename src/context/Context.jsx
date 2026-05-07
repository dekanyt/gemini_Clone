import { createContext, useState } from "react"
import runChat from "../config/Gemini";

const Context = createContext();

const ContextProvide = (props)=>{

    const [input, setinput] =useState("");
    const [recentprompt,setrecentprompt] =useState("");
    const [preprompt,setpreprompt] = useState([]);
    const [showresult,setshowresult]=useState(false);
    const [loading ,setloading] = useState(false);
    const [resultdata, setresultdata] = useState("");

    const delaypara =(index,nextword)=>{
       setTimeout(() => {
        setresultdata(prev=>prev+nextword)
       }, 75*index);
    }
    const  newChat=()=>{
        setloading(false)
        setshowresult(false)
    }

const onSent = async (prompt) =>{
    setresultdata("")
    setloading(true)
    setshowresult(true)
    let response;
    if(prompt!== undefined){
         response = await runChat(prompt);
         setrecentprompt(prompt)
    }
    else{
        setpreprompt(prev=>[...prev,input])
        setrecentprompt(input)
        response = await runChat(input); 
    }
    setrecentprompt(input)
    setpreprompt(prev=>[...prev,input])
    
    let responseArray = response.split("**")
    let newResponse=" ";
    for(let i=0; i<responseArray.length;i++){
        if(i === 0 || i%2 !==1){
           newResponse+= responseArray[i];
        }
        else{
            newResponse+= "<b>" + responseArray[i] + "</b>"
        }
    }
    let newResponse2 = newResponse.split("*").join("</br>")
    let newResponseArray = newResponse2.split(" ");
    for (let i=0;i<newResponseArray.length;i++){
        const nextword = newResponseArray[i];
        delaypara(i,nextword+" ")
    }
    setloading(false)
    setinput("")

}

    const contextValue = {
      preprompt,
      setpreprompt,
      onSent,
      setrecentprompt,
      recentprompt,
      showresult,
      loading,
      resultdata,
      input,
      setinput,
      newChat
    }
    
    return(
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    )
}
export {Context , ContextProvide};