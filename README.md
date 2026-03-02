# ☕ Origen Coffee - Sistema de Gestión de Cafetería

Sistema completo de gestión para **Origen Coffee**, café de especialidad en Huánuco, Perú. Incluye portal público con menú interactivo, sistema de pedidos online, panel de administración con POS, pantalla barista en tiempo real, programa de lealtad y dashboard analytics.

## 🛠️ Stack Tecnológico

- **Framework:** Next.js 16 (App Router, RSC)
- **Lenguaje:** TypeScript (strict)
- **Estilos:** Tailwind CSS v4
- **Base de Datos:** PostgreSQL + Prisma ORM
- **Autenticación:** NextAuth.js v5 (JWT)
- **Estado:** Zustand (cart, POS, barista)
- **3D:** React Three Fiber + drei
- **Gráficas:** Recharts
- **Validación:** Zod + react-hook-form
- **Iconos:** Lucide React

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── (public)/         # Portal público
│   │   ├── page.tsx      # Home con hero 3D
│   │   ├── menu/         # Menú con categorías
│   │   ├── order/        # Carrito de compras
│   │   ├── checkout/     # Proceso de pago (3 pasos)
│   │   ├── success/      # Confirmación de pedido
│   │   ├── loyalty/      # Programa de lealtad
│   │   └── about/        # Nosotros
│   ├── (auth)/           # Autenticación
│   │   ├── login/        # Inicio de sesión
│   │   └── register/     # Registro
│   ├── admin/            # Panel de administración
│   │   ├── page.tsx      # Dashboard con KPIs y gráficas
│   │   ├── pos/          # Punto de Venta
│   │   ├── barista/      # Pantalla Barista (SSE real-time)
│   │   ├── inventory/    # Gestión de inventario
│   │   ├── menu/         # CRUD de productos
│   │   ├── orders/       # Historial de pedidos
│   │   ├── loyalty/      # Admin programa lealtad
│   │   └── users/        # Gestión de usuarios
│   └── api/              # Rutas API
├── components/
│   ├── ui/               # Componentes base
│   ├── public/           # Componentes portal público
│   ├── admin/            # Componentes panel admin
│   └── three/            # Escenas Three.js
├── hooks/                # Custom hooks
├── lib/                  # Utilidades
├── store/                # Zustand stores
└── types/                # TypeScript types
```

## 🚀 Instalación

### Prerrequisitos
- Node.js 18+
- PostgreSQL 15+

### Setup

```bash
cd origen-coffee
npm install

# Configurar .env.local con tu DATABASE_URL de PostgreSQL
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

## 🔑 Credenciales de Prueba

| Rol | Email | Contraseña |
|-----|-------|------------|
| **Admin** | admin@origencoffee.pe | admin123 |
| **Barista** | barista@origencoffee.pe | barista123 |
| **Cliente** | maria@email.com | customer123 |

## 📱 Funcionalidades

- **Portal Público:** Home 3D, menú con modificadores, checkout multi-paso, programa lealtad
- **POS:** Grid de productos, tickets con descuentos, tipos de pedido
- **Barista:** Pantalla real-time (SSE) con timer y alertas
- **Dashboard:** KPIs, gráfica de ventas 30 días, top productos
- **Inventario:** Stock con alertas de nivel bajo
- **Seed:** 4 usuarios, 6 categorías, 24 productos, 100 pedidos históricos
