import React, { useReducer } from 'react'

export default function Exercise05() {
    let input:string= "";
    const initialState= {
        input:""
    }
    const reducer=( state:any, action:any)=>{
        if(action.type==="CHANGE"){
            return {input:action.payload}
        }
        return state;
    }
    const [state, dispatch]=useReducer(reducer, initialState);
    const handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        input=e.target.value;
        dispatch({type:"CHANGE", payload:input})
    }
    
  return (
    <div>
      <p>{state.input}</p>
      <input type="text" placeholder="Input"
      onChange={handleChange}
      />
    </div>
  )
}
