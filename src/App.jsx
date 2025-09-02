 import { use, useState } from 'react'
 import './App.css'

// // function App() {

// //   const[state, setState]=useState(0);



// //   const onIncremmentClick = () =>{
// //     setState(state +1);
// //   }
// //   const onDecrementClick =  () => {
// //     setState(state - 1);
// //   }
 
 



// //   return (
// //     <>
// //     <h1>HOOKS</h1>
// //     <button onClick={onIncremmentClick} >Increment</button>
// //     <div>
// //       THe value is {state}.
// //     </div>
// //     <br />
// //     <br />
// //     <div>
// //       <button onClick={onDecrementClick}>Decrement</button><br />
// //       The value is {state}.
// //     </div>
    
     
// //     </>
// //   )
// // }

// const AddButton = (props) => {

//   const onIncrementValue = () =>{
//     props.setCount(props.count +1)
//   }
//   return(
//     <button onClick={onIncrementValue} >Increment {props.count} </button>
//   )
// }

// const DecrementButton = (props) =>{

//   const onDecrementValue = () =>{
//     props.setCount(props.count -1)
//   }
//   return(
//     <button onClick={onDecrementValue}>Decrement {props.count} </button>
//   )
// }

// function App(){
//   const [count,setCount] = useState(0);
//   //props --> props is basically used to pass value from parent component to child component

//   return (
//     <>
//     <AddButton  count={count} setCount={setCount}  />
//     <DecrementButton  count={count} setCount={setCount} />
//     </>
//   )
// }
// export default App


function App(){
  const initialState = {
    name: '',
    address: '',
    email: '',
    password:'',
    contact: ''

  }

  const [form,setForm]=useState(initialState);
  

  const onNameChange =(e)=>{
    setForm({...form,name: e.target.value});
  }
  
  const onAddressChange =(e)=>{
    setForm({...form,address:e.target.value})
  }

  const onEmailChange =(e)=>{
    setForm({...form,address:e.target.value})
  }

   const onPasswordChange =(e)=>{
    setForm({...form,password:e.target.value})
  }
   const onContactChange =(e)=>{
    setForm({...form,contact:e.target.value})
  }



  console.log(form);
  return(
    <>
    <div>
      <label>Name: </label>
      <input type="text" placeholder='Please Enter your name' onChange={onNameChange} />
    </div>
     <div>
      <label>Address: </label>
      <input type="text" placeholder='Please Enter your address' onChange={onAddressChange} />
    </div>
     <div>
      <label>Email: </label>
      <input type="text" placeholder='Please Enter your email' onChange={onEmailChange} />
    </div>
     <div>
      <label>Password: </label>
      <input type="text" placeholder='Please Enter your password' onChange={onPasswordChange} />
    </div>
     <div>
      <label>Contact: </label>
      <input type="text" placeholder='Please Enter your contact' onChange={onContactChange}  />
    </div>
    </>
    
  )
}
export default App