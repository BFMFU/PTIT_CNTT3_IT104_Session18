import React, { useReducer } from 'react'

export default function Exercise09() {
const validateEmail = (email:string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const validatePassword = (password:string) => password.length >= 6;

const initialState = {
  username: '',
  password: '',
  remember: false,
  errors: {
    username: '',
    password: ''
  },
  isSubmitting: false,
};

const reducer = (state:any, action:any) => {
  switch (action.type) {
    case 'SET_USERNAME':
      return {
        ...state,
        username: action.payload,
        errors: {
          ...state.errors,
          username: validateEmail(action.payload) ? '' : 'Email không hợp lệ',
        },
      };
    case 'SET_PASSWORD':
      return {
        ...state,
        password: action.payload,
        errors: {
          ...state.errors,
          password: validatePassword(action.payload) ? '' : 'Password phải từ 6 ký tự',
        },
      };
    case 'TOGGLE_REMEMBER':
      return {
        ...state,
        remember: !state.remember,
      };
    case 'SUBMIT_START':
      return {
        ...state,
        isSubmitting: true,
      };
    case 'SUBMIT_END':
      return {
        ...state,
        isSubmitting: false,
      };
    default:
      return state;
  }
};
  const [state, dispatch] = useReducer(reducer, initialState);

  const isFormValid =
    validateEmail(state.username) &&
    validatePassword(state.password) &&
    !state.errors.username &&
    !state.errors.password;

  const handleSubmit = (e:React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isFormValid) return;

    dispatch({ type: 'SUBMIT_START' });

    setTimeout(() => {
      dispatch({ type: 'SUBMIT_END' });
      alert('Đăng nhập thành công');
    }, 1500);
  };

  return (
    <div className="login-container">
      <h2>Secure Access Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            placeholder="Enter your username"
            value={state.username}
            onChange={(e) => dispatch({ type: 'SET_USERNAME', payload: e.target.value })}
          />
          {state.errors.username && <p className="error">{state.errors.username}</p>}
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={state.password}
            onChange={(e) => dispatch({ type: 'SET_PASSWORD', payload: e.target.value })}
          />
          {state.errors.password && <p className="error">{state.errors.password}</p>}
        </div>

        <div className="form-group remember">
          <input
            type="checkbox"
            checked={state.remember}
            onChange={() => dispatch({ type: 'TOGGLE_REMEMBER' })}
          />
          <label>Remember Me</label>
        </div>

        <button type="submit" disabled={!isFormValid || state.isSubmitting}>
          {state.isSubmitting ? 'Đang đăng nhập...' : 'Login'}
        </button>
      </form>

      <div>
        <a href="#">Forgot Password?</a>
        <br />
        <span>
          Don't have an account? <a href="#">Register for an account</a>
        </span>
      </div>
    </div>
  );
};