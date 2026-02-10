# Mobile Commerce Flow & WhatsApp Template 🚀

Este proyecto es una plantilla de comercio móvil de alto rendimiento, diseñada con **Arquitectura Hexagonal (Screaming Architecture)** y principios **SOLID**, utilizando **Astro**, **React**, **Tailwind CSS v4** y **Bun**.

## 🏗️ Arquitectura (Hexagonal)

El proyecto está organizado siguiendo los principios de Clean Architecture para asegurar que la lógica de negocio sea independiente de los detalles técnicos (como la API de pago o la UI).

-   **`src/core/domain`**: Contiene las entidades de negocio (como `Cart`) y la lógica pura que no depende de nada externo.
-   **`src/core/application`**: Casos de uso (como `CheckoutUseCase`). Aquí reside la orquestación de la lógica de negocio.
-   **`src/core/ports`**: Interfaces (contratos) que definen cómo el núcleo interactúa con el mundo exterior.
-   **`src/infrastructure`**: Implementaciones concretas (Adapters) para servicios externos como Flow (pagos) y WhatsApp (notificaciones).
-   **`src/ui`**: La capa de presentación con componentes React, hooks y estilos.

## 🛠️ Tecnologías

-   **Astro**: Framework principal para un rendimiento excepcional y manejo de APIs.
-   **React**: Biblioteca para la interfaz de usuario dinámica (Carrito, Checkout).
-   **Bun**: Runtime de JavaScript increíblemente rápido para gestionar paquetes y scripts.
-   **Tailwind CSS v4**: Motor de estilos de última generación para una UI moderna y fluida.
-   **Flow API**: Integración real con entorno Sandbox para procesamiento de pagos.

## 🚀 Inicio Rápido

1.  **Instalar dependencias:**
    ```bash
    bun install
    ```

2.  **Configurar variables de entorno:**
    Crea un archivo `.env` en la raíz con tus credenciales de Flow Sandbox:
    ```env
    FLOW_API_KEY=tu_api_key
    FLOW_SECRET_KEY=tu_secret_key
    ```

3.  **Iniciar servidor de desarrollo:**
    ```bash
    bun dev
    ```

## 📖 Guía para Desarrolladores

### Agregar un nuevo Producto
Edita el archivo [constants.tsx](file:///c:/Users/J/Desktop/mobile-commerce-flow-&-whatsapp-template/src/constants.tsx) y añade un nuevo objeto al array `PRODUCTS`.

### Modificar el Flujo de Pago
La lógica principal reside en [CheckoutUseCase.ts](file:///c:/Users/J/Desktop/mobile-commerce-flow-&-whatsapp-template/src/core/application/CheckoutUseCase.ts). Si necesitas cambiar cómo se procesa una orden, este es el lugar.

### Personalización de Estilos
Este proyecto utiliza Tailwind v4. Los estilos globales están en [index.css](file:///c:/Users/J/Desktop/mobile-commerce-flow-&-whatsapp-template/src/index.css) y la configuración en [tailwind.config.js](file:///c:/Users/J/Desktop/mobile-commerce-flow-&-whatsapp-template/tailwind.config.js).

---
Desarrollado con ❤️ para flujos de comercio modernos.
