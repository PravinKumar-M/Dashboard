import { create } from "zustand";

const Usestore =create((set)=>({
    name: "",
    pass: "",
    theme:"light",
    isloggedin: false,
    toggleTheme:()=>set((state)=>({
        theme: state.theme === "light"?"dark":"light",})),
    setName:(name)=>set({name}),
    setPass:(pass)=>set({pass}),
    loginuser:(name,pass)=>set({name,pass,isloggedin:true}),
    logout: ()=>set({name:"",pass:"",isloggedin:false})
}));
export default Usestore;