# API de Productos con Arquitectura Limpia

## Descripción del Proyecto

API RESTful para la gestión de productos desarrollada con Node.js y Express, siguiendo los principios de Arquitectura Limpia (Clean Architecture). El proyecto demuestra la separación de responsabilidades en capas bien definidas, facilitando el mantenimiento, testing y escalabilidad.

## Recurso Principal

**Producto (Product)**: Entidad central del sistema con los siguientes atributos:
- `id`: Identificador único
- `name`: Nombre del producto
- `description`: Descripción detallada
- `price`: Precio del producto
- `category`: Categoría a la que pertenece
- `stock`: Cantidad disponible en inventario
- `createdAt`: Fecha de creación
- `updatedAt`: Fecha de última actualización

## Endpoints de la API

### 1. Crear Producto
```
POST /api/products
Content-Type: application/json

{
  "name": "Laptop Dell XPS 15",
  "description": "Laptop de alto rendimiento",
  "price": 1299.99,
  "category": "Electronics",
  "stock": 50
}
```

### 2. Obtener Todos los Productos (con filtros, ordenación y paginación)
```
GET /api/products?page=1&limit=10&sortBy=price&order=asc&category=Electronics&minPrice=100&maxPrice=2000&search=laptop
```

**Parámetros de Query:**
- `page`: Número de página (default: 1)
- `limit`: Productos por página (default: 10)
- `sortBy`: Campo para ordenar (price, name, createdAt, etc.)
- `order`: Dirección de ordenamiento (asc, desc)
- `category`: Filtrar por categoría
- `minPrice`: Precio mínimo
- `maxPrice`: Precio máximo
- `search`: Búsqueda en nombre y descripción

**Respuesta:**
```json
{
  "data": [
    {
      "id": "1234567890",
      "name": "Laptop Dell XPS 15",
      "description": "Laptop de alto rendimiento",
      "price": 1299.99,
      "category": "Electronics",
      "stock": 50,
      "createdAt": "2025-10-05T10:00:00Z",
      "updatedAt": "2025-10-05T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 45,
    "totalPages": 5
  }
}
```

### 3. Obtener Producto por ID
```
GET /api/products/:id
```

### 4. Actualizar Producto
```
PUT /api/products/:id
Content-Type: application/json

{
  "name": "Laptop Dell XPS 15 (Updated)",
  "price": 1199.99,
  "stock": 45
}
```

### 5. Eliminar Producto
```
DELETE /api/products/:id
```

##  Arquitectura Limpia

El proyecto sigue los principios de Clean Architecture, organizando el código en tres capas principales:

###  Capa de Dominio (Domain Layer)
**Responsabilidad**: Contiene la lógica de negocio pura e independiente de frameworks.



**Características:**
- No tiene dependencias externas
- Contiene las reglas de negocio críticas
- Es la capa más estable del sistema

###  Capa de Aplicación (Application Layer)
**Responsabilidad**: Orquesta los casos de uso del sistema.

**Características:**
- Depende solo de la capa de dominio
- Implementa los casos de uso del negocio
- Es independiente de frameworks y UI

###  Capa de Infraestructura (Infrastructure Layer)
**Responsabilidad**: Implementa los detalles técnicos y frameworks.

**Características:**
- Depende de las capas internas
- Implementa detalles técnicos (BD, HTTP, etc.)
- Es la capa más volátil y fácil de cambiar

## Flujo de una Petición

```
Cliente HTTP 
  ↓
Router (productRoutes.js)
  ↓
Controller (ProductController.js)
  ↓
Use Case (CreateProduct, GetProducts, etc.)
  ↓
Repository Interface (IProductRepository)
  ↓
Repository Implementation (InMemoryProductRepository)
  ↓
Domain Entity (Product)
```

## Decisiones Arquitectónicas

### 1. Inversión de Dependencias
- Las capas internas no conocen las externas
- Se utilizan interfaces para desacoplar capas
- El repositorio se inyecta en los casos de uso

**Beneficio**: Permite cambiar la implementación del repositorio (de memoria a MongoDB, PostgreSQL, etc.) sin afectar la lógica de negocio.

### 2. Separación de Responsabilidades
- Cada clase tiene una única responsabilidad
- Los casos de uso son independientes entre sí
- Los controladores solo manejan HTTP, no lógica de negocio

**Beneficio**: Facilita el testing unitario y el mantenimiento del código.

### 3. DTOs (Data Transfer Objects)
- Los DTOs transforman entidades de dominio a formato de respuesta
- Separan el modelo interno del modelo expuesto en la API

**Beneficio**: Permite cambiar la estructura interna sin afectar a los clientes de la API.

### 4. Repository Pattern
- Abstrae el acceso a datos detrás de una interface
- Implementación actual usa memoria (fácil para testing)

**Beneficio**: Facilita la migración a bases de datos reales sin cambiar la lógica de negocio.

### 5. Error Handling Centralizado
- Un middleware maneja todos los errores de forma consistente
- Los casos de uso lanzan excepciones, no manejan HTTP

**Beneficio**: Respuestas de error consistentes y código más limpio.

## Escalabilidad de la API

### Escalabilidad Horizontal
**Cómo lograrlo:**
1. **Stateless Design**: La API no mantiene estado entre peticiones
2. **Load Balancer**: Usar NGINX o AWS ELB para distribuir carga
3. **Múltiples Instancias**: Ejecutar N instancias del servicio en contenedores (Docker + Kubernetes)


### Escalabilidad Vertical
**Mejoras de rendimiento:**
1. **Caché**: Implementar Redis para cachear productos frecuentes
2. **Database**: Migrar de in-memory a MongoDB/PostgreSQL con índices optimizados
3. **Rate Limiting**: Limitar peticiones por IP/usuario

### Escalabilidad de Base de Datos
**Estrategias:**
1. **Read Replicas**: Separar lecturas de escrituras
2. **Sharding**: Particionar datos por categoría o rango de IDs
3. **Índices**: Crear índices en campos frecuentemente consultados (category, price)

### Microservicios
**Evolución futura:**
Separar en servicios independientes:
- **Product Service**: Gestión de productos
- **Inventory Service**: Control de stock
- **Search Service**: Búsqueda y filtrado optimizado (Elasticsearch)
- **API Gateway**: Punto de entrada único

### Caching Strategy
**Niveles de caché:**
1. **Cliente**: Cache-Control headers
2. **CDN**: CloudFlare/CloudFront para assets estáticos
3. **Aplicación**: Redis para productos populares
4. **Base de datos**: Query cache en PostgreSQL/MongoDB

### Monitoreo y Performance
**Herramientas:**
- **Logging**: Winston/Pino para logs estructurados
- **Métricas**: Prometheus + Grafana
- **APM**: New Relic o DataDog
- **Health Checks**: Endpoints /health y /ready

##  Instalación y Ejecución

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm start

# La API estará disponible en http://localhost:3000
```

##  Dependencias

```json
{
  "dependencies": {
    "express": "^4.18.0"
  }
}
```

##  Consideraciones de Seguridad para Producción

1. **Autenticación**: Implementar JWT o OAuth2
2. **Validación**: Añadir validación robusta con Joi o express-validator
3. **Rate Limiting**: Proteger contra DDoS
4. **CORS**: Configurar orígenes permitidos
5. **Helmet**: Headers de seguridad HTTP
6. **Sanitización**: Prevenir inyección SQL/NoSQL

