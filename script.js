let deferredPrompt;

// Función para abrir secciones
function openSection(section) {
    switch(section) {
        case 'presupuesto':
            window.location.href = 'Presupuesto/presupuesto.html';
            break;
        case 'art':
            alert('Accediendo a la sección: A.R.T');
            // Aquí puedes implementar la navegación a A.R.T
            break;
        case 'sanatorio':
            alert('Accediendo a la sección: Sanatorio');
            // Aquí puedes implementar la navegación a Sanatorio
            break;
        default:
            alert(`Accediendo a la sección: ${section.toUpperCase()}`);
    }
}

// Event listener para el botón de instalación
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    document.getElementById('installPrompt').style.display = 'flex';
});

// Función para instalar PWA
async function installPWA() {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
            console.log('PWA instalada exitosamente');
        }
        deferredPrompt = null;
        document.getElementById('installPrompt').style.display = 'none';
    }
}

// Función para cerrar el prompt de instalación
function dismissInstallPrompt() {
    document.getElementById('installPrompt').style.display = 'none';
}

// Service Worker para PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then((registration) => {
                console.log('SW registrado: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registro falló: ', registrationError);
            });
    });
}

// Detectar si la app está instalada
window.addEventListener('appinstalled', () => {
    console.log('PWA instalada');
    document.getElementById('installPrompt').style.display = 'none';
});
