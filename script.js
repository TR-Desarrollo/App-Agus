let deferredPrompt;

// Función para abrir secciones
function openSection(section) {
    switch(section) {
        case 'presupuesto':
            window.location.href = '/App-Agus/Presupuesto/presupuesto.html';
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
    console.log('beforeinstallprompt disparado');
    e.preventDefault();
    deferredPrompt = e;
    
    // Mostrar el prompt de instalación
    const installPrompt = document.getElementById('installPrompt');
    if (installPrompt) {
        installPrompt.style.display = 'flex';
        console.log('Prompt de instalación mostrado');
    } else {
        console.error('Elemento installPrompt no encontrado');
    }
});

// Función para instalar PWA
async function installPWA() {
    console.log('Función installPWA llamada');
    if (deferredPrompt) {
        console.log('Prompt de instalación disponible, procediendo...');
        try {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            console.log('Resultado de la instalación:', outcome);
            if (outcome === 'accepted') {
                console.log('PWA instalada exitosamente');
            } else {
                console.log('Instalación cancelada por el usuario');
            }
        } catch (error) {
            console.error('Error durante la instalación:', error);
        } finally {
            deferredPrompt = null;
            const installPrompt = document.getElementById('installPrompt');
            if (installPrompt) {
                installPrompt.style.display = 'none';
            }
        }
    } else {
        console.log('No hay prompt de instalación disponible');
    }
}

// Función para cerrar el prompt de instalación
function dismissInstallPrompt() {
    console.log('Cerrando prompt de instalación');
    const installPrompt = document.getElementById('installPrompt');
    if (installPrompt) {
        installPrompt.style.display = 'none';
    }
}

// Service Worker para PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        console.log('Registrando Service Worker para GitHub Pages...');
        
        // Limpiar Service Workers antiguos si existen
        navigator.serviceWorker.getRegistrations().then((registrations) => {
            for (let registration of registrations) {
                registration.unregister();
                console.log('Service Worker antiguo eliminado');
            }
        });
        
        // Registrar nuevo Service Worker
        navigator.serviceWorker.register('/App-Agus/sw.js', { scope: '/App-Agus/' })
            .then((registration) => {
                console.log('SW registrado exitosamente: ', registration);
                
                // Verificar si hay actualizaciones
                registration.addEventListener('updatefound', () => {
                    console.log('Nueva versión del SW disponible');
                });
                
                // Manejar errores del Service Worker
                registration.addEventListener('error', (error) => {
                    console.error('Error en el Service Worker:', error);
                });
            })
            .catch((registrationError) => {
                console.error('SW registro falló: ', registrationError);
            });
    });
} else {
    console.log('Service Worker no soportado en este navegador');
}

// Detectar si la app está instalada
window.addEventListener('appinstalled', () => {
    console.log('PWA instalada exitosamente');
    const installPrompt = document.getElementById('installPrompt');
    if (installPrompt) {
        installPrompt.style.display = 'none';
    }
});

// Verificar si la app ya está instalada
window.addEventListener('load', () => {
    // Verificar si la app está en modo standalone (instalada)
    if (window.matchMedia('(display-mode: standalone)').matches) {
        console.log('La app ya está instalada');
        const installPrompt = document.getElementById('installPrompt');
        if (installPrompt) {
            installPrompt.style.display = 'none';
        }
    } else {
        console.log('La app no está instalada');
    }
    
    // Verificar si estamos en la URL correcta para GitHub Pages
    if (window.location.pathname !== '/App-Agus/index.html' && 
        window.location.pathname !== '/App-Agus/' &&
        !window.location.pathname.includes('/App-Agus/')) {
        console.log('Redirigiendo a la página principal de GitHub Pages...');
        window.location.href = '/App-Agus/index.html';
    }
});
