import { ColorInput } from "./components/ColorInput"
import { ColorSample } from "./components/ColorSample"
import { useEffect, useState } from "react"
import { randomColor, compareRGB, getRGB } from "./services/color.jsx"

const App = () => {

  const [color, setColor] = useState('#fff');
  const [random, setRandom] = useState(randomColor());
  const [nota, setNota] = useState(0);
  const [showControls, setShowControls] = useState(false)
  const [showNota, setShowNota] = useState(false);

  function guessColor() {
    setNota(compareRGB(getRGB(color), getRGB(random)))
    setShowNota(true)
  }

  function restartGame() {
    setRandom(randomColor());
    setColor('#fff');
    setNota(0);
    setShowNota(false);
    setShowControls(false);
}

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowControls(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, [showControls]);

  return (
    <>

      {
        !showControls && !showNota && (
          <ColorSample color={random}/>
        )
      }

      {showControls && !showNota && (
        <>
          <ColorSample color={color}/>
          <ColorInput color={color} setColor={setColor}/>
          <button onClick={() => guessColor()}> Chutar </button>
        </>
      )

      }

      {showNota && (
        <>
            <ColorSample color={color}/>
            <ColorSample color={random}/>
          <h2>{nota}</h2>
          <button onClick={restartGame}>Jogar Novamente</button>
        </>
      )}
    </>
  )
}

export default App