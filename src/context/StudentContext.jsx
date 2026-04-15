import { createContext, useReducer, useEffect } from "react";
import axios from "axios";

export const StudentContext = createContext();

const reducer = (state, action) => {
  switch (action.type) {
    case "SET": return action.payload;
    case "ADD": return [...state, action.payload];
    case "UPDATE": return state.map(s => s._id === action.payload._id ? action.payload : s);
    case "DELETE": return state.filter(s => s._id !== action.payload);
    default: return state;
  }
};

export const StudentProvider = ({ children }) => {
  const [students, dispatch] = useReducer(reducer, []);

  useEffect(() => {
    axios.get("http://localhost:5000/api/students").then(res => {
      dispatch({ type: "SET", payload: res.data });
    });
  }, []);

  const addStudent = async (student) => {
    const res = await axios.post("http://localhost:5000/api/students", student);
    dispatch({ type: "ADD", payload: res.data });
  };

  const updateStudent = async (id, student) => {
    const res = await axios.put(`http://localhost:5000/api/students/${id}`, student);
    dispatch({ type: "UPDATE", payload: res.data });
  };

  const deleteStudent = async (id) => {
    await axios.delete(`http://localhost:5000/api/students/${id}`);
    dispatch({ type: "DELETE", payload: id });
  };

  return (
    <StudentContext.Provider value={{ students, addStudent, updateStudent, deleteStudent }}>
      {children}
    </StudentContext.Provider>
  );
};
