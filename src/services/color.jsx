// Arquivo que gerencia a lógica das cores, como pegar uma cor aleatória, separar valores RGB e comparar duas cores, devolvendo um valor de 0 a 10

export function randomColor() {
    let red = Math.floor(Math.random() * 256)
    let green = Math.floor(Math.random() * 256)
    let blue = Math.floor(Math.random() * 256)

    let color = '#';
    color += red.toString(16)
    color += green.toString(16)
    color += blue.toString(16)
    return color;
}

export function getRGB(color) {
    let rgb = []
    rgb.push(parseInt(color.slice(1, 3), 16))
    rgb.push(parseInt(color.slice(3, 5), 16))
    rgb.push(parseInt(color.slice(5, 7), 16))
    return rgb;
}

export function compareRGB(color1, color2) {
    let nota = 0;
    for(let i = 0; i <= 2; i++) {
    nota += (Math.abs(color1[i] - color2[i])/255) * 10/3
    }
    return (10 - nota).toFixed(2);
}
