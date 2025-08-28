import React, { useReducer } from "react";

export default function Exercise01() {
  const inintialState = {
    count: 0,
  };
  const countReduceer = (state: any, action: any) => {
    if(action==="INCREASE"){
      return {count:state.count++}
    }
    return state
  };
  const [state, dispatch] = useReducer(countReduceer, inintialState);
  const increase=()=>{
    dispatch("INCREASE");
  }
  return (
    <div>
      <p>{state.count}</p>
      <button onClick={increase}>Increase</button>
    </div>
  );
}
