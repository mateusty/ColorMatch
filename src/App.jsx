import { ColorInput } from "./components/ColorInput"
import { ColorSample } from "./components/ColorSample"
import { useEffect, useState } from "react"

const App = () => {

  const [color, setColor] = useState('#fff');

  
  // function getColors() {
  //   console.log("red: " + color.slice(1, 3) +
  //   "\n green:" + color.slice(3, 5) +
  //   "\n blue" + color.slice(5, 7))
  // }


  // Esse useEffect serve para converter as cores para 3 valores do RGB de 0 à 255, para conseguir realizar um calculo de semelhança entre 2 cores
  useEffect(() => {
        console.log("red: " + parseInt(color.slice(1, 3), 16) +
    "\ngreen: " + parseInt(color.slice(3, 5), 16) +
    "\nblue " + parseInt(color.slice(5, 7), 16))
  }, [color])

  return (
    <>
      <ColorSample color={color}/>
      <ColorInput color={color} setColor={setColor}/>
    </>
  )
}

export default App