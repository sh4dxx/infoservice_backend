
### ENPOINTS PUBLICOS

## Login
#### GET /api/v1/personas/login
```python
request
    payload:
        {   "correo": "trabajador@servicios.cl",
            "contrasena": "contrasena",
        }

response:
    {
        "correo": "trabajador@servicios.cl",
        "contrasena": "JWT TOKEN",
        "nombre": "Marcela_Rojas",
        "ap_paterno": "Rojas",
        "ap_materno": "Pérez",
        "rut": "18.456.789-0",
        "telefono": "+56 9 9234 5678",
        "activo": true,
        "rol_id": 2,
        "id": "1"
    }  
```

## Registro
#### POST /api/v1/personas
```python
request
    payload:
    {
        "correo": "trabajador2@servicios.cl",
        "contrasena": "CONTRASENA",
        "nombre": "Jorge_Sepúlveda",
        "ap_paterno": "Sepúlveda",
        "ap_materno": "Araya",
        "rut": "13.567.890-1",
        "telefono": "+56 9 6567 8901",
        "activo": true,
        "rol_id": 2
    }

response:
    {
        "correo": "trabajador2@servicios.cl",
        "contrasena": "JWT TOKEN",
        "nombre": "Jorge",
        "ap_paterno": "Sepúlveda",
        "ap_materno": "Araya",
        "rut": "13.567.890-1",
        "telefono": "+56 9 6567 8901",
        "activo": true,
        "rol_id": 2,
        "id": "2"
    }
```


## Servicios
#### GET /api/v1/servicios
```python
request
    payload:
        {}

response:
    [
        {
        "titulo": "Servicio 1",
        "descripcion": "Servicio 1",
        "detalle": "Servicio 1",
        "precio": 15000,
        "foto": "img",
        "activo": true,
        "valoracion": 4,
        "categoria_id": 1,
        "id": "1"
        },
        {
        "titulo": "Servicio 2",
        "descripcion": "Servicio 2",
        "detalle": "Servicio 2",
        "precio": 10000,
        "foto": "img",
        "activo": true,
        "valoracion": 5,
        "categoria_id": 1,
        "id": "2"
        }
    ]
```



##
### ENPOINTS PRIVADOS

## Servicios

#### GET /api/v1/servicios/{$id}
```python
request
    payload:
        {
            "correo": "admin@admin.com",
            "contrasena": "JWT",
        }

response:
        {
            "titulo": "SERVICIO 2",
            "descripcion": "SERVICIO 2",
            "detalle": "SERVICIO 2",
            "precio": 15000,
            "foto": "img",
            "activo": true,
            "valoracion": 4,
            "categoria_id": 1,
            "id": "1"
        }
```


#### POST /api/v1/servicios
```python
request
    payload:
        {
            "correo": "hogarfix@servicios.cl",
            "contrasena":"JWT_TOKEN",
            "titulo": "SERVICIO 3",
            "descripcion": "SERVICIO 3",
            "detalle": "SERVICIO 3",
            "precio": 15000,
            "foto": "img",
            "valoracion": 0,
            "categoria_id": 1
        }

response:
    [
        {
        "titulo": "SERVICIO 2",
        "descripcion": "SERVICIO 2",
        "detalle": "SERVICIO 2",
        "precio": 15000,
        "foto": "img",
        "activo": true,
        "valoracion": 4,
        "categoria_id": 1,
        "id": "1"
        },
        {
        "titulo": "SERVICIO 3",
        "descripcion": "SERVICIO 3",
        "detalle": "SERVICIO 3",
        "precio": 10000,
        "foto": "img",
        "activo": true,
        "valoracion": 5,
        "categoria_id": 1,
        "id": "2"
        }
    ]
```

#### PUT /api/v1/servicios
```python
request
    payload:
        {
            "correo": "hogarfix@servicios.cl",
            "contrasena":"JWT_TOKEN",
            "titulo": "SERVICIO EDITADO",
            "descripcion": "SERVICIO EDITADO",
            "detalle": "SERVICIO EDITADO",
            "precio": 15000,
            "valoracion": 4,
            "categoria_id": 1
        }

response:
[
    {
    "titulo": "SERVICIO EDITADO",
    "descripcion": "SERVICIO EDITADO",
    "detalle": "SERVICIO EDITADO.",
    "precio": 15000,
    "foto": "img",
    "activo": true,
    "valoracion": 4,
    "categoria_id": 1,
    "id": "1"
    },
    {
    "titulo": "SERVICIO 2",
    "descripcion": "SERVICIO 2",
    "detalle": "SERVICIO 2",
    "precio": 10000,
    "foto": "img",
    "activo": true,
    "valoracion": 5,
    "categoria_id": 1,
    "id": "2"
    }
]
```


## Personas
#### PUT /api/v1/personas
```python
request
    payload:
    {
        "correo": "admin@admin.com",
        "contrasena": "JWT",
        "nombre": "USUARIO EDITADO",
        "ap_paterno": "USUARIO EDITADO",
        "ap_materno": "USUARIO EDITADO",
        "telefono": "+56992345678",
        "activo": true
    }

response:
    [
      {
        "correo": "hogarfix@servicios.cl",
        "contrasena": "HogarFix2025!",
        "nombre": "persona 1",
        ...
      },
      {
        "correo": "hogarfix@servicios.cl",
        "contrasena": "HogarFix2025!",
        "nombre": "persona 2",
        ...
      }
    ]
```

#### GET /api/v1/personas/{$id}
```python
request
    payload:
        {}

response:
    {
        "correo": "admin@admin.com",
        "contrasena": "JWT",
        "nombre": "Marcela",
        ...
    }  
```

#### DELETE /api/v1/personas
```python
request
    payload:
        {
            "correo": "admin@admin.com",
            "contrasena": "JWT",
        }

response:
    {}
```

## Contratos trabajador
#### GET /api/v1/contratos

```python
request
    payload:
        {
            "correo": "trabajador@gmail.com",
            "contrasena": "JWT",
        }

response:
    [
        {
            "cliente_id": 65,
            "trabajador_id": 66,
            "servicio_id": 92,
            "cantidad": 83,
            "total": "752.79",
            "contratado": false,
            "finalizado": false,
            "valoracion": 58,
            "id": "1"
        }
    ]
```

#### GET /api/v1/contratos/{$id}
```python
request
    payload:
        {
            "correo": "trabajador@gmail.com",
            "contrasena": "JWT",
        }

response:
    {
        "cliente_id": 65,
        "trabajador_id": 66,
        "servicio_id": 92,
        "cantidad": 83,
        "total": "752.79",
        "contratado": false,
        "finalizado": false,
        "valoracion": 58,
        "id": "1"
    }
```

## Contrato clientes
#### GET /api/v1/contratos

```python
request
    payload:
        {
            "correo": "cliente@gmail.com",
            "contrasena": "JWT",
        }

response:
    [
        {
            "cliente_id": 65,
            "trabajador_id": 66,
            "servicio_id": 92,
            "cantidad": 83,
            "total": "752.79",
            "contratado": false,
            "finalizado": false,
            "valoracion": 58,
            "id": "1"
        }
    ]
```

#### GET /api/v1/contratos/{$id}
```python
request
    payload:
        {
            "correo": "cliente@gmail.com",
            "contrasena": "JWT",
        }

response:
    {
        "cliente_id": 65,
        "trabajador_id": 66,
        "servicio_id": 92,
        "cantidad": 83,
        "total": "752.79",
        "contratado": false,
        "finalizado": false,
        "valoracion": 58,
        "id": "1"
    }
```

#### PUT /api/v1/contratos
```python
request
    payload:
        {
            "correo": "cliente@gmail.com",
            "contrasena": "JWT",
            "cliente_id": 65,
            "trabajador_id": 66,
            "servicio_id": 92,
            "cantidad": 83,
            "total": "752.79",
            "contratado": false,
            "finalizado": false,
            "valoracion": 58,
            "id": "1"
        }

response:
    {
        "cliente_id": 65,
        "trabajador_id": 66,
        "servicio_id": 92,
        "cantidad": 83,
        "total": "752.79",
        "contratado": false,
        "finalizado": false,
        "valoracion": 58,
        "id": "1"
    }
```

## Carro de compras
#### GET /api/v1/carrito

```python
request
    payload:
        [
            {
                "correo": "cliente@gmail.com",
                "contrasena": "JWT",
                "cliente_id": 65,
                "trabajador_id": 66,
                "servicio_id": 92,
                "cantidad": 83,
                "total": "752.79",
            },
            {
                "correo": "cliente@gmail.com",
                "contrasena": "JWT",
                "cliente_id": 65,
                "trabajador_id": 66,
                "servicio_id": 92,
                "cantidad": 83,
                "total": "752.79",
            }
        ]

response:
    [
        {
            "cliente_id": 65,
            "trabajador_id": 66,
            "servicio_id": 92,
            ...
        },
        {
            "cliente_id": 65,
            "trabajador_id": 66,
            "servicio_id": 93,
            ...
        }
    ]
```



## Roles
#### GET /api/v1/roles/{$id}

```python
request
    header:
        {"Autorization": "JWT_TOKEN"}
    payload:
        {}

response:
    {
        "nombre": "ADMINISTRADOR",
        "id": "1"
    }
```

## Categorias
#### GET /api/v1/categorias

```python
request
    header:
        {"Autorization": "JWT_TOKEN"}
    payload:
        {}

response:
    [
        {
            "nombre": "Casa/Hogar",
            "id": "1"
        },
        {
            "nombre": "Jardineria",
            "id": "2"
        }
    ]
```

#### POST /api/v1/categorias
```python
request
    header:
        {"Autorization": "JWT_TOKEN"}
    payload:
        {
            "nombre": "NUEVO"
        }

response:
    [
        {
            "nombre": "Casa/Hogar",
            "id": "1"
        },
        {
            "nombre": "Jardineria",
            "id": "2"
        }
    ]
```

#### PUT /api/v1/categorias
```python
request
    header:
        {"Autorization": "JWT_TOKEN"}
    payload:
        {
            "nombre": "NOMBRE ACTUALIZADO"
        }

response:
    [
        {
            "nombre": "Casa/Hogar",
            "id": "1"
        },
        {
            "nombre": "Jardineria",
            "id": "2"
        }
    ]
```

#### DELETE /api/v1/categorias/{$id}
```python
request
    header:
        {"Autorization": "JWT_TOKEN"}
    payload:
        {}

response:
    {}
```

