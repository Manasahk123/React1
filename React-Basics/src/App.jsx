import "./App.css";
import Title from "./Title.jsx";
import ProductTab from "./ProductTab.jsx";
import MsgBox from "./msgBox.jsx";

function Description(){
  return <h1>iam Description!</h1>
}
function App() {
 
  return(
    <>
  <Title/>
  <Title/>
  <Description/>
  <Description/>
  <ProductTab/>
  <MsgBox userName="shradha" textColor="yellow"/>
  <MsgBox userName="apna college" textColor="Blue"/>
    </>
  );
}

export default App;
