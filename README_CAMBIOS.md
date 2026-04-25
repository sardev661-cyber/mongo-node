# 🎨 SocialHub - Proyecto Node.js + MongoDB + Express

## ✨ Cambios Realizados

Se ha implementado un diseño profesional y moderno con las siguientes mejoras:

### 🎯 **Nuevo CSS Global**
- ✅ Archivo `public/css/style.css` con paleta de colores morada/rosa elegante
- ✅ Diseño responsivo (adapta a móviles, tablets y desktop)
- ✅ Efectos hover y transiciones suaves
- ✅ Variables CSS personalizables

### 🎨 **Paleta de Colores**
```css
--primary-color: #667eea      (Morado)
--secondary-color: #764ba2    (Morado oscuro)
--accent-color: #f093fb       (Rosa)
--dark-bg: #1a1a2e            (Fondo oscuro)
--light-bg: #16213e           (Fondo claro)
--card-bg: #0f3460            (Fondo de tarjetas)
```

### 📄 **Vistas Actualizadas**
1. **`home.ejs`** - Página de inicio renovada
2. **`posts.ejs`** - Lista de posts con tarjetas elegantes
3. **`post-form.ejs`** - Formulario de crear/editar posts
4. **`layout.ejs`** - Template principal (nuevo)

### 🖼️ **Componentes Estilizados**
- **Navegación** - Con logo gradiente y enlaces interactivos
- **Tarjetas** - Efecto hover con elevación
- **Botones** - Gradientes y estados hover
- **Formularios** - Inputs con bordes brillantes al focus
- **Tags** - Hashtags con estilos interactivos
- **Footer** - Pie de página profesional

## 🚀 **Cómo Ejecutar**

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar variables de entorno
Crea un archivo `.env` en la raíz con:
```
MONGODB_URI=mongodb://localhost:27017/social-media
PORT=3000
```

### 3. Iniciar el servidor
```bash
npm start
```

O en desarrollo con nodemon:
```bash
npm run dev
```

El proyecto estará disponible en: **http://localhost:3000**

## 📁 **Estructura del Proyecto**

```
mongo-node/
├── public/
│   └── css/
│       └── style.css          (✨ CSS GLOBAL)
├── src/
│   ├── controllers/
│   │   └── postController.js
│   ├── db/
│   │   └── database.js
│   ├── models/
│   │   ├── Post.js
│   │   └── User.js
│   ├── repositories/
│   │   ├── postRepository.js
│   │   └── UserRepository.js
│   ├── routes/
│   │   ├── home.routes.js
│   │   └── post.routes.js
│   ├── services/
│   │   └── postService.js
│   └── views/
│       ├── layout.ejs         (✨ NUEVO)
│       ├── home.ejs           (✨ ACTUALIZADO)
│       ├── posts.ejs          (✨ ACTUALIZADO)
│       └── post-form.ejs      (✨ ACTUALIZADO)
├── app.js                     (✨ ACTUALIZADO)
└── package.json
```

## 🎯 **Características**

✅ Diseño moderno y profesional  
✅ Paleta de colores elegante (morado/rosa)  
✅ Totalmente responsivo  
✅ Efectos hover suaves  
✅ Sin afectar la funcionalidad  
✅ Compatible con todas las vistas  
✅ Fácil de personalizar  

## 🔧 **Personalización**

Para cambiar los colores, edita las variables CSS en `public/css/style.css`:

```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --accent-color: #f093fb;
  /* ... más colores ... */
}
```

## 📝 **Notas**

- El CSS es completamente global y no interfiere con el funcionamiento
- Todos los estilos de Materialize han sido reemplazados por CSS personalizado
- El proyecto mantiene 100% de funcionalidad con mejor apariencia

---

**¡Tu proyecto está listo para verse profesional! 🎉**
