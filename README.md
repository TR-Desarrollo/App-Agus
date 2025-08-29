# App-Agus Dashboard

Un dashboard moderno y responsive para gestión empresarial.

## 🎯 Características

- **Dashboard con 4 secciones principales:**
  - 💰 **Presupuesto**: Gestión y control de presupuestos empresariales
  - 🏥 **A.R.T**: Administración de Riesgos del Trabajo
  - 🏨 **Sanatorio**: Gestión de servicios médicos y administración sanatorial
  - 🏥 **IMO**: Sanatorio privado IMO

- **Diseño moderno y responsive:**
  - Funciona en móviles y desktop
  - Paleta de colores negro y azul
  - Logo personalizado con `LogoCaballo.jpg`

- **Paleta de colores:**
  - Negro (#0f172a) como color principal
  - Azul (#1e3a8a, #3b82f6) como color de acento
  - Gradientes modernos y efectos visuales

## 🚀 Instalación y Uso

### Ejecutar localmente
```bash
# Abrir el archivo index.html en un navegador web
# O usar un servidor local:
python -m http.server 8000
# O con Node.js:
npx serve .
```

### En GitHub Pages
La aplicación está disponible en: [https://tr-desarrollo.github.io/App-Agus/](https://tr-desarrollo.github.io/App-Agus/)

## 🎨 Personalización

### Cambiar colores
Editar las variables CSS en `styles.css`:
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
├── LogoCaballo.jpg     # Logo principal
├── Presupuesto/        # Módulo de presupuesto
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
- [ ] Agregar autenticación de usuarios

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
