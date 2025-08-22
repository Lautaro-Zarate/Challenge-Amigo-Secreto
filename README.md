# 🎁 Sortear Amigo Secreto

Un juego simple y elegante para organizar sorteos de amigo secreto. Permite añadir participantes y sortear aleatoriamente quién será el amigo secreto elegido.

## ✨ Funcionalidades

### 🔹 Gestión de Participantes
- **Añadir nombres**: Input con validación para agregar participantes al sorteo
- **Validación de duplicados**: Previene añadir el mismo nombre dos veces
- **Validación de campos vacíos**: No permite añadir nombres en blanco

### 🔹 Visualización
- **Lista visual**: Muestra todos los participantes en chips estilizados
- **Estado vacío**: Mensaje informativo cuando no hay participantes
- **Resultado destacado**: Muestra el ganador del sorteo de forma prominente

### 🔹 Sorteo
- **Sorteo aleatorio**: Selecciona un participante al azar usando `Math.random()`
- **Resultado visual**: Muestra el ganador con emojis y formato destacado

### Tecnologías Utilizadas
- **HTML5**: Estructura semántica y accesible
- **CSS3**: Estilos modernos con flexbox.
- **JavaScript**: Lógica de la aplicación sin dependencias

### Arquitectura del Código

#### HTML
- Estructura semántica con contenedor principal
- Input con label asociado para accesibilidad
- Botones con clases CSS descriptivas
- Áreas dedicadas para lista de nombres y resultados

#### CSS
- **Diseño responsive**: Máximo ancho de 500px centrado
- **Sistema de colores**: Verde para añadir, azul para sortear
- **Efectos visuales**: Sombras, bordes redondeados y transiciones
- **Chips de nombres**: Elementos inline con fondo distintivo

#### JavaScript
- **Array global**: `friends[]` almacena todos los participantes
- **Funciones principales**:
  - `addName()`: Valida y añade nombres al array
  - `drawName()`: Sortea aleatoriamente un participante
  - `updateNamesList()`: Actualiza la visualización de participantes
  - `hideResult()`: Oculta resultados previos
- **Validaciones**: Nombres vacíos y duplicados

### Flujo de la Aplicación
1. Usuario escribe un nombre en el input
2. Presiona "Añadir Nombre"
3. Sistema valida el nombre (no vacío, no duplicado)
4. Nombre se añade al array y se actualiza la visualización
5. Usuario puede repetir el proceso o sortear
6. Al sortear, se selecciona aleatoriamente un participante
7. Resultado se muestra de forma destacada

## 🚀 Cómo Usar

1. Abre `index.html` en cualquier navegador web
2. Escribe el nombre de un participante
3. Haz clic en "Añadir Nombre"
4. Repite para todos los participantes
5. Haz clic en "Sortear Amigo Secreto"
6. ¡Disfruta del resultado!

## 🎨 Características de Diseño

- **Interfaz limpia**: Diseño minimalista y fácil de usar
- **Colores intuitivos**: Verde para añadir, azul para sortear
- **Responsive**: Se adapta a diferentes tamaños de pantalla
- **Feedback visual**: Estados hover y transiciones suaves
- **Accesibilidad**: Labels asociados y estructura semántica

## 📱 Compatibilidad

- ✅ Todos los navegadores modernos
- ✅ Dispositivos móviles y tablets
- ✅ No requiere conexión a internet
- ✅ Sin dependencias externas