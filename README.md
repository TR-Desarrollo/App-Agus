# App-Agus Dashboard PWA

Un dashboard moderno y responsive para gestión empresarial con funcionalidades de Progressive Web App (PWA).

## 🎯 Características

- **Dashboard con 3 secciones principales:**
  - 💰 **Presupuesto**: Gestión y control de presupuestos empresariales
  - 🏥 **A.R.T**: Administración de Riesgos del Trabajo
  - 🏨 **Sanatorio**: Gestión de servicios médicos y administración sanatorial

- **Diseño PWA completo:**
  - Instalable como aplicación nativa
  - Funciona offline
  - Service Worker para caching
  - Manifest.json configurado
  - Responsive design para móviles y desktop

- **Paleta de colores:**
  - Negro (#0f172a) como color principal
  - Azul (#1e3a8a, #3b82f6) como color de acento
  - Gradientes modernos y efectos visuales

- **Logo personalizado:**
  - Utiliza `LogoCaballo.jpg` como logo principal
  - Iconos para cada sección del dashboard

## 🚀 Instalación y Uso

### 1. Ejecutar localmente
```bash
# Abrir el archivo index.html en un navegador web
# O usar un servidor local:
python -m http.server 8000
# O con Node.js:
npx serve .
```

### 2. Instalar como PWA
1. Abrir la aplicación en Chrome/Edge
2. Aparecerá un botón "Instalar" en la barra de direcciones
3. Hacer clic en "Instalar" para agregar al escritorio
4. La app funcionará como una aplicación nativa

## 📱 Funcionalidades PWA

- **Offline**: La aplicación funciona sin conexión a internet
- **Caching**: Almacena recursos localmente para mejor rendimiento
- **Instalable**: Se puede instalar en dispositivos móviles y desktop
- **Responsive**: Se adapta a diferentes tamaños de pantalla
- **Fast**: Carga rápida gracias al Service Worker

## 🎨 Personalización

### Cambiar colores
Editar las variables CSS en `index.html`:
```css
/* Colores principales */
--primary-black: #0f172a;
--primary-blue: #1e3a8a;
--accent-blue: #3b82f6;
```

### Agregar nuevas secciones
1. Agregar nueva tarjeta en el HTML
2. Actualizar la función `openSection()` en JavaScript
3. Agregar icono y descripción apropiados

## 🔧 Estructura de archivos

```
App-Agus/
├── index.html          # Página principal del dashboard
├── styles.css          # Estilos CSS del dashboard
├── script.js           # Funcionalidad JavaScript
├── manifest.json       # Configuración PWA
├── sw.js              # Service Worker
├── LogoCaballo.jpg    # Logo principal
├── Presupuesto/       # Módulo de presupuesto
│   ├── presupuesto.html    # Página del presupuesto
│   ├── presupuesto.css     # Estilos del presupuesto
│   └── presupuesto.js      # Funcionalidad del presupuesto
└── README.md          # Este archivo
```

## 🌐 Navegadores compatibles

- Chrome 67+
- Edge 79+
- Firefox 67+
- Safari 11.1+
- Opera 54+

## 📋 Próximos pasos

- [ ] Implementar funcionalidades específicas para cada sección
- [ ] Agregar base de datos local (IndexedDB)
- [ ] Implementar sincronización de datos
- [ ] Agregar notificaciones push
- [ ] Implementar autenticación de usuarios

## 🤝 Contribución

Para contribuir al proyecto:
1. Fork del repositorio
2. Crear rama para nueva funcionalidad
3. Commit de cambios
4. Push a la rama
5. Crear Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver archivo LICENSE para más detalles.

---

**Desarrollado con ❤️ para App-Agus**
