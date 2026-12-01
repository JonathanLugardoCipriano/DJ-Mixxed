const { app, BrowserWindow, shell, dialog } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const appHtmlPath = path.join(__dirname, 'consola_dj_ia_automix_bloques_de_1_hora.html');
const appHtmlUrl = pathToFileURL(appHtmlPath);

function openExternalUrl(value) {
    try {
        const url = new URL(value);
        if (url.protocol !== 'https:' && url.protocol !== 'http:') return;
        shell.openExternal(url.href).catch(error => {
            console.error('No se pudo abrir el enlace externo:', error);
        });
    } catch (error) {
        console.error('Se rechazó un enlace externo no válido:', error);
    }
}

function createWindow() {
    const mainWindow = new BrowserWindow({
        width: 1440,
        height: 960,
        minWidth: 1024,
        minHeight: 700,
        title: 'AURA DJ AI Beta',
        backgroundColor: '#07090e',
        autoHideMenuBar: true,
        show: false,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            sandbox: true,
            webSecurity: true
        }
    });

    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
        openExternalUrl(url);
        return { action: 'deny' };
    });

    mainWindow.webContents.on('will-navigate', (event, url) => {
        const destination = new URL(url);
        if (destination.protocol === 'file:' && destination.href.split('#')[0] === appHtmlUrl.href) {
            return;
        }
        event.preventDefault();
        openExternalUrl(url);
    });

    mainWindow.once('ready-to-show', () => mainWindow.show());
    mainWindow.loadFile(appHtmlPath).catch(error => {
        console.error('No se pudo cargar AURA DJ AI:', error);
        dialog.showErrorBox(
            'No se pudo iniciar AURA DJ AI Beta',
            `No se encontró o no se pudo abrir la interfaz:\n${error.message}`
        );
        app.quit();
    });

    if (process.env.AURA_DJ_DEVTOOLS === '1') {
        mainWindow.webContents.openDevTools({ mode: 'detach' });
    }
}

app.whenReady().then(() => {
    app.setAppUserModelId('com.auradj.ai.beta');
    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
}).catch(error => {
    console.error('No se pudo iniciar Electron:', error);
    app.quit();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});
