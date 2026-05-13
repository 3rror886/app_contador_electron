const { app, BrowserWindow} = require("electron");

function CriarJanela() {
    const janela = new BrowserWindow({
        width: 700,
        height: 400,
    })

    janela.loadFile("index.html")
}

app.whenReady().then(CriarJanela)