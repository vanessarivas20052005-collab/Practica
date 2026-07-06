const {app,BrowserWindow} = require('electron');
const path = require('path');

function crearVentana(){

    const ventana = new BrowserWindow({
        width:1000,
        height:700,
        webPreferences:{
            nodeIntegration:true,
            contextIsolation:false
        }
    });

    ventana.loadFile('./views/index.html');
}

app.whenReady().then(crearVentana);