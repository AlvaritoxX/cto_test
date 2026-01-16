# Implementación del Estado Online/Offline en Navbar

## Descripción General

Se ha implementado un componente profesional de estado online/offline integrado en la navbar de la aplicación Next.js, con las siguientes características:

## Estructura de Archivos

### 1. Componentes React

#### `/app/components/Navbar.tsx`
Navbar principal de la aplicación que incluye:
- Logo y enlaces de navegación
- Iconos de notificaciones y mensajes
- **Componente OnlineStatus integrado**
- Avatar de usuario
- Menú responsive para móviles

#### `/app/components/OnlineStatus.tsx`
Componente dropdown del estado online/offline que incluye:
- **Estado visible (contraído):**
  - Indicador visual con punto animado (verde/rojo)
  - Texto del estado actual ("En línea" / "Desconectado" / motivo)
  - Icono dropdown
  
- **Dropdown abierto:**
  - Toggle switch ON/OFF con animación
  - Selector de motivo de desconexión (bonito y bien diseñado)
  - Contador de mensajes nuevos del inbox (si hay mensajes)
  - Loader animado cuando se está actualizando

### 2. Custom Hook

#### `/app/hooks/useOnlineStatus.ts`
Hook personalizado que maneja toda la lógica:
- **Estado del componente:**
  - `isOnline`: estado online/offline
  - `offlineReason`: motivo de desconexión
  - `unreadCount`: contador de mensajes nuevos
  - `isLoading`: estado de carga

- **Funciones:**
  - `toggleOnlineStatus()`: Cambiar entre online/offline
  - `updateOfflineReason()`: Actualizar motivo de desconexión
  - `setUnreadCount()`: Actualizar contador de mensajes

- **Sincronización:**
  - Guarda estado en localStorage
  - Sincroniza con API backend
  - Mantiene estado entre recargas de página

### 3. API Routes

#### `/app/api/set_user_online/route.ts`
Endpoint POST para actualizar el estado online del usuario:
```typescript
POST /api/set_user_online
Body: {
  online: boolean,
  offline_reason: string
}
```

#### `/app/api/assign_botted_conversations/route.ts`
Endpoint POST para asignar conversaciones al bot cuando el usuario se desconecta:
```typescript
POST /api/assign_botted_conversations
```

## Funcionalidades Implementadas

### ✅ Toggle Online/Offline
- Switch visual con animación
- Actualización inmediata del UI
- Llamada a API para persistir cambio
- Sincronización con localStorage

### ✅ Selector de Motivo de Desconexión
Opciones disponibles:
- En almuerzo
- En reunión
- Ocupado
- Fin del día

El selector solo se muestra cuando el usuario está desconectado.

### ✅ Indicador Visual del Estado
- **Online:** Punto verde con animación de pulso
- **Offline:** Punto rojo estático
- Texto descriptivo del estado actual

### ✅ Contador de Mensajes Nuevos
- Badge con número de mensajes
- Muestra "99+" para más de 99 mensajes
- Solo se muestra si hay mensajes nuevos

### ✅ Loader de Actualización
- Spinner animado mientras se procesa la actualización
- Deshabilita controles durante la actualización
- Feedback visual inmediato

### ✅ Responsive Design
- Desktop: Dropdown completo con texto
- Mobile: Solo indicador visual + dropdown
- Adaptación automática del layout

### ✅ Sincronización con localStorage
- Persiste estado entre sesiones
- Restaura estado al cargar la página
- Mantiene motivo de desconexión

### ✅ Integración con API
- Llamadas POST a `/api/set_user_online`
- Llamadas POST a `/api/assign_botted_conversations` al desconectar
- Manejo de errores y reintentos

## Diseño Visual

### Colores
- **Online:** Verde (#10B981) con animación de pulso
- **Offline:** Rojo (#EF4444)
- **Hover:** Gris claro para botones
- **Focus:** Anillo azul en controles

### Espaciado
- Padding consistente (p-3, p-4)
- Gaps entre elementos (gap-2, gap-3)
- Bordes redondeados (rounded-lg)

### Animaciones
- Pulso en indicador online
- Rotación del icono dropdown
- Transición suave del toggle switch
- Spinner para estados de carga

### Dark Mode
- Soporte completo para modo oscuro
- Colores adaptados automáticamente
- Bordes y fondos ajustados

## Uso del Componente

### Básico
```tsx
import Navbar from './components/Navbar';

export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
```

### Con Hook Personalizado
```tsx
import { useOnlineStatus } from './hooks/useOnlineStatus';

function MyComponent() {
  const { 
    isOnline, 
    offlineReason, 
    unreadCount,
    toggleOnlineStatus 
  } = useOnlineStatus();
  
  return (
    <div>
      <p>Estado: {isOnline ? 'Online' : 'Offline'}</p>
      {!isOnline && <p>Motivo: {offlineReason}</p>}
      <button onClick={toggleOnlineStatus}>
        Cambiar estado
      </button>
    </div>
  );
}
```

## Testing

Para probar el componente:

1. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

2. Abrir http://localhost:3000

3. Interactuar con el componente en la navbar:
   - Hacer clic en el botón de estado para abrir el dropdown
   - Usar el toggle para cambiar entre online/offline
   - Seleccionar un motivo de desconexión
   - Verificar que el estado se mantiene al recargar

## Próximos Pasos / Mejoras Posibles

- [ ] Integrar con sistema de autenticación real
- [ ] Conectar con WebSocket para actualizaciones en tiempo real
- [ ] Agregar notificaciones toast con Notyf (como en el spec original)
- [ ] Sincronizar con checkbox del inbox (si existe)
- [ ] Agregar tests unitarios con Jest/React Testing Library
- [ ] Implementar autorización con `authorized?('conversations', 'read')`
- [ ] Conectar contador de mensajes con API real
- [ ] Agregar Turbo Streams para actualización del contador

## Diferencias con Implementación Rails Original

Esta implementación es una adaptación para Next.js/React del diseño original en Rails:

| Rails (Original) | Next.js (Implementado) |
|-----------------|------------------------|
| ERB Partials | React Components |
| Stimulus Controllers | React Hooks |
| Turbo Streams | React State Management |
| Rails API | Next.js API Routes |
| Asset Pipeline | Tailwind CSS |
| jQuery | React + Native JS |

## Tecnologías Utilizadas

- **Next.js 16** - Framework React
- **React 19** - Librería UI
- **TypeScript** - Type Safety
- **Tailwind CSS 4** - Estilos
- **localStorage** - Persistencia local
- **Fetch API** - Llamadas HTTP

## Soporte de Navegadores

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile Safari iOS 14+
- Chrome Mobile Android 90+
