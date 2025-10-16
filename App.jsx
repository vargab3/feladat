import { StrictMode } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import './App.css'





export const App = () => {

  return (
    
      <div className="border">
       Dobozok - App  
       <BoxComponent hatterSzin="green" kiindulo={2} />
       <BoxComponent hatterSzin="blue" kiindulo={2} />
       <BoxComponent hatterSzin="red" kiindulo={2}  />
      </div>
    
  )
}















const BoxComponent =({kiindulo, hatterSzin, }){
  const [getSzamlalo, setSzamlalo] = useState(props.kiindulo);
  return(
    <div
    style={{width:"150px", height:"150px", backgroundColor: hatterSzin}}
    className="p-2 m-5 rounded text-center justify-content-center"
    
    
   
   

  >
  </div>  

  );
}

    
  

export default App
