
const InputForm = (props) => {
    const formSubmitHandler = (event) =>{
        event.preventDefault();
        const title = event.target.title.value;
        const password = event.target.password.value;
        
        props.onAdd({title,password});
        event.target.reset();
        
    }
  return (
   <form onSubmit={formSubmitHandler}>
        <h1>Password Keeper</h1>
        <label htmlFor="title">Title</label>
        <input type="text" id="title" name="title"/>
        <label htmlFor="password">Password</label>
        <input type="text" id="password" name="password"/>
        <p>Total Passwords:</p>
        <button type="submit">Add New Password</button>
        {/* <label htmlFor="search">Search:</label>
        <input type="text" name="" id="search" /> */}
   </form>
  )
}

export default InputForm
