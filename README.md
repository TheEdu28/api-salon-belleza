# API REST - Sistema de Salón de Belleza

API REST para gestión completa de un salón de belleza con Node.js, Express, Sequelize y MySQL.

## 📋 Características

- **Gestión de Clientes**: CRUD completo con puntos de lealtad
- **Servicios**: Administración de servicios con precios y descuentos
- **Personal**: Control de empleados con especialidades y comisiones
- **Citas**: Sistema de reservas con estado y seguimiento
- **Inventario**: Control de productos y herramientas

## 🚀 Instalación

### 1. Instalar dependencias

```bash
cd api-salon
npm install
```

### 2. Configurar MySQL

Ejecuta el siguiente script en MySQL para crear la base de datos y el usuario:

```bash
mysql -u root -p < database.sql
```

O manualmente en MySQL:

```sql
CREATE DATABASE salon_belleza_db;
CREATE USER 'api_user'@'localhost';
GRANT ALL PRIVILEGES ON salon_belleza_db.* TO 'api_user'@'localhost';
FLUSH PRIVILEGES;
```

### 3. Iniciar el servidor

```bash
npm start
```

O para desarrollo con auto-reload:

```bash
npm run dev
```

El servidor estará disponible en `http://localhost:3000`

## 📡 Endpoints de la API

### Clientes

- `GET /clientes` - Obtener todos los clientes
- `GET /clientes/:id` - Obtener un cliente por ID
- `GET /agregar-cliente?name=Juan&phone=555-1234&email=...` - Agregar cliente
- `GET /editar-cliente?id=1&name=Juan&phone=555-1234&...` - Editar cliente
- `GET /eliminar-cliente?id=1` - Eliminar cliente

**Parámetros obligatorios**: `name`, `phone`  
**Parámetros opcionales**: `email`, `preferences`, `notes`, `loyaltyPoints`

### Servicios

- `GET /servicios` - Obtener todos los servicios
- `GET /servicios/:id` - Obtener un servicio por ID
- `GET /agregar-servicio?name=Corte&price=250&category=Corte&...` - Agregar servicio
- `GET /editar-servicio?id=1&name=Corte&price=250&...` - Editar servicio
- `GET /eliminar-servicio?id=1` - Eliminar servicio

**Parámetros obligatorios**: `name`, `price`, `category`  
**Parámetros opcionales**: `description`, `duration`, `discount`

### Personal

- `GET /personal` - Obtener todo el personal
- `GET /personal/:id` - Obtener un miembro del personal por ID
- `GET /agregar-personal?name=Maria&specialty=Estilista&...` - Agregar personal
- `GET /editar-personal?id=1&name=Maria&specialty=Estilista&...` - Editar personal
- `GET /eliminar-personal?id=1` - Eliminar personal

**Parámetros obligatorios**: `name`, `specialty`  
**Parámetros opcionales**: `phone`, `email`, `schedule`, `commission`, `notes`

### Citas

- `GET /citas` - Obtener todas las citas
- `GET /citas/:id` - Obtener una cita por ID
- `GET /agregar-cita?clientName=Juan&clientPhone=555-1234&serviceName=Corte&date=2025-11-24&time=10:00&...` - Agregar cita
- `GET /editar-cita?id=1&clientName=Juan&...` - Editar cita
- `GET /eliminar-cita?id=1` - Eliminar cita

**Parámetros obligatorios**: `clientName`, `clientPhone`, `serviceName`, `date`, `time`  
**Parámetros opcionales**: `staffName`, `notes`, `status`

### Inventario

- `GET /inventario` - Obtener todo el inventario
- `GET /inventario/:id` - Obtener un item por ID
- `GET /agregar-inventario?name=Shampoo&category=Productos&quantity=10&...` - Agregar item
- `GET /editar-inventario?id=1&name=Shampoo&quantity=5&...` - Editar item
- `GET /eliminar-inventario?id=1` - Eliminar item

**Parámetros obligatorios**: `name`, `category`, `quantity`  
**Parámetros opcionales**: `minQuantity`, `price`, `supplier`, `notes`

## 🌐 Uso con DevTunnels

Para exponer tu API localmente usando DevTunnels:

### 1. Instalar DevTunnels

```bash
# Instalar globalmente
npm install -g @microsoft/dev-tunnels-cli

# O descargar desde: https://aka.ms/devtunnels
```

### 2. Crear y ejecutar el túnel

```bash
# Iniciar sesión
devtunnel user login

# Crear un túnel
devtunnel create --allow-anonymous

# Iniciar el túnel en el puerto 3000
devtunnel port create -p 3000

# Iniciar el host
devtunnel host
```

Obtendrás una URL pública como: `https://xxxxx.devtunnels.ms`

### 3. Conectar desde tu app React Native

Actualiza la URL base en tu aplicación para usar la URL del túnel:

```javascript
const API_URL = 'https://xxxxx.devtunnels.ms';

// Ejemplo de uso
fetch(`${API_URL}/clientes`)
  .then(res => res.json())
  .then(data => console.log(data));
```

## 📝 Ejemplos de Uso

### Agregar un cliente

```
GET http://localhost:3000/agregar-cliente?name=Juan Perez&phone=555-1234&email=juan@email.com&loyaltyPoints=50
```

### Obtener todos los servicios

```
GET http://localhost:3000/servicios
```

### Crear una cita

```
GET http://localhost:3000/agregar-cita?clientName=Juan Perez&clientPhone=555-1234&serviceName=Corte de Cabello&date=2025-11-24&time=10:00&staffName=Maria&status=Pendiente
```

## 🛠️ Tecnologías

- **Node.js** - Runtime de JavaScript
- **Express** - Framework web
- **Sequelize** - ORM para MySQL
- **MySQL** - Base de datos
- **CORS** - Permite peticiones desde cualquier origen

## 📂 Estructura del Proyecto

```
api-salon/
├── models/
│   └── index.js          # Modelos de Sequelize
├── servidor.js           # Servidor principal
├── package.json          # Dependencias
├── database.sql          # Script de configuración de BD
└── README.md            # Este archivo
```

## 🔧 Configuración

Para cambiar la configuración de la base de datos, edita el archivo `models/index.js`:

```javascript
const sequelize = new Sequelize('salon_belleza_db', 'api_user', '', {
    host: 'localhost',
    dialect: 'mysql'
});
```

## 📊 Modelos de Datos

### Cliente
- id, name, phone, email, preferences, notes, loyaltyPoints

### Servicio
- id, name, description, price, duration, category, discount

### Personal
- id, name, specialty, phone, email, schedule, commission, notes

### Cita
- id, clientName, clientPhone, serviceName, date, time, staffName, notes, status

### Inventario
- id, name, category, quantity, minQuantity, price, supplier, notes

## 🐛 Solución de Problemas

### Error de conexión a MySQL

Verifica que MySQL esté corriendo:

```bash
# Windows
net start MySQL

# Verificar estado
mysql -u api_user
```

### Puerto 3000 ocupado

Cambia el puerto en `servidor.js`:

```javascript
const PORT = 3001; // O cualquier otro puerto disponible
```

## 📄 Licencia

ISC

---

**Desarrollado para el Sistema de Gestión de Salón de Belleza** 💇‍♀️✨
