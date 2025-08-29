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
            window.location.href = 'Sanatorio/sanatorio.html';
            break;
        case 'imo':
            alert('Accediendo a la sección: IMO');
            // Aquí puedes implementar la navegación a IMO
            break;
        default:
            alert(`Accediendo a la sección: ${section.toUpperCase()}`);
    }
}

// Función para verificar si estamos en la página correcta
window.addEventListener('load', () => {
    console.log('App-Agus Dashboard cargado correctamente');
    
    // Verificar si estamos en la URL correcta
    if (window.location.pathname !== '/App-Agus/index.html' && 
        window.location.pathname !== '/App-Agus/' &&
        window.location.pathname !== '/index.html' &&
        window.location.pathname !== '/' &&
        !window.location.pathname.includes('/App-Agus/')) {
        console.log('Redirigiendo a la página principal...');
        window.location.href = './index.html';
    }
});
