

function Button() {

    const showAlert = (text: string)=>{
        alert(text);
    }

  return (
    <button className="text-white p-3 rounded-md text-sm bg-black"
     onClick={()=>{
        showAlert("hello app");
     }}>
        Button
    </button>
  )
}

export default Button