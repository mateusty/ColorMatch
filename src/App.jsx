import { ColorInput } from "./components/ColorInput"
import { ColorSample } from "./components/ColorSample"
import { useEffect, useState } from "react"

const App = () => {

  const [color, setColor] = useState('#fff');
  const [random, setRandom] = useState(randomColor());

  
  function randomColor() {
    let red = Math.floor(Math.random() * 256)
    let green = Math.floor(Math.random() * 256)
    let blue = Math.floor(Math.random() * 256)

    let color = '#';
    color += red.toString(16)
    color += green.toString(16)
    color += blue.toString(16)
    return color;
  }

  function getRGB(color) {
    let rgb = []
    rgb.push(parseInt(color.slice(1, 3), 16))
    rgb.push(parseInt(color.slice(3, 5), 16))
    rgb.push(parseInt(color.slice(5, 7), 16))
    return rgb;
  }

  function compareRGB(color1, color2) {
    let nota = 0;
    for(let i = 0; i <= 2; i++) {
      nota += (Math.abs(color1[i] - color2[i])/255) * 10/3
    }
    return 10 - nota;
  }


  // Esse useEffect serve para converter as cores para 3 valores do RGB de 0 à 255, para conseguir realizar um calculo de semelhança entre 2 cores
  useEffect(() => {
        console.log(getRGB(random))
        console.log(compareRGB(getRGB(color), getRGB(random)))
  }, [color, random])

  return (
    <>
      <ColorSample color={color}/>
      <ColorInput color={color} setColor={setColor}/>
    </>
  )
}

export default App