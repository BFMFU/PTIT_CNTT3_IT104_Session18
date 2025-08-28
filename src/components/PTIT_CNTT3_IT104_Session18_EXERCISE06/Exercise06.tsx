import React, { useReducer } from "react";

const genderReducer = (state:any, action:any) => {
  switch (action.type) {
    case "SET_GENDER":
      return action.payload;
    default:
      return state;
  }
};

export default function Exercise06() {
  const [gender, dispatch] = useReducer(genderReducer, "Nam"); 

  const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: "SET_GENDER", payload: e.target.value });
  };

  return (
    <div>
      <h3>Chọn giới tính:</h3>
      <label>
        <input
          type="radio"
          value="Nam"
          checked={gender === "Nam"}
          onChange={handleChange}
        />
        Nam
      </label>
      <br />
      <label>
        <input
          type="radio"
          value="Nữ"
          checked={gender === "Nữ"}
          onChange={handleChange}
        />
        Nữ
      </label>
      <br />
      <label>
        <input
          type="radio"
          value="Khác"
          checked={gender === "Khác"}
          onChange={handleChange}
        />
        Khác
      </label>

      <p>Selected gender: {gender}</p>
    </div>
  );
}
