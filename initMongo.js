db = db.getSiblingDB('traveltogether');

// 1. Colección de Usuarios
db.Usuario.insertMany([
    {
        "_id": 1,
        "alias": "viajero1",
        "nombre": "Carlos Rodríguez",
        "correo": "carlos.rodriguez@email.com",
        "pass": "hash_password_aqui",
        "preferencias": { "tabaco": "FUMADOR", "mascota": "COMPAÑÍA" }
    },
    {
        "_id": 2,
        "alias": "mariag",
        "nombre": "María González",
        "correo": "maria.gonzalez@email.com",
        "pass": "hash_password_aqui",
        "preferencias": { "tabaco": "TOLERANTE", "mascota": "ASISTENCIA" }
    },
    {
        "_id": 3,
        "alias": "aventurero",
        "nombre": "Juan Pérez",
        "correo": "juan.perez@email.com",
        "pass": "hash_password_aqui",
        "preferencias": { "tabaco": "NO_FUMADOR", "mascota": "NINGUNA" }
    },
    {
        "_id": 4,
        "alias": "explorer",
        "nombre": "Ana López",
        "correo": "ana.lopez@email.com",
        "pass": "hash_password_aqui",
        "preferencias": { "tabaco": "TOLERANTE", "mascota": "COMPAÑÍA" }
    }
]);

// 2. Colección de Destinos
db.Destino.insertMany([
    {
        "_id": 1,
        "nombre": "Picos de Europa",
        "descripcion": "Parque Nacional en los Picos de Europa",
        "ubicacion": { "type": "Point", "coordinates": [-4.820179, 43.189094] },
        "dificultad": 3,
        "recomendaciones": [
            { "nombre": "Guía de montaña certificado", "descuento": 10.00 }
        ]
    },
    {
        "_id": 2,
        "nombre": "Camino de Santiago",
        "descripcion": "Ruta de peregrinación desde Roncesvalles",
        "ubicacion": { "type": "Point", "coordinates": [-1.271104, 42.669149] },
        "dificultad": 2,
        "recomendaciones": [
            { "nombre": "Albergue del Peregrino", "descuento": 15.50 }
        ]
    },
    {
        "_id": 3,
        "nombre": "Costa Brava",
        "descripcion": "Playas y calas mediterráneas",
        "ubicacion": { "type": "Point", "coordinates": [3.121817, 42.026020] },
        "dificultad": 1,
        "recomendaciones": [
            { "nombre": "Hotel con vistas al mar", "descuento": 20.00 }
        ]
    }
]);

// 3. Colección de Viajes
db.Viaje.insertMany([
    {
        "_id": 1,
        "nombre": "Ruta por los Picos",
        "descripcion": "Excursión de 3 días por los Picos de Europa",
        "idCreador": 1,
        "maxParticipantes": 6,
        "fechas": {
            "inicio": new Date("2026-01-23T09:00:00Z"),
            "fin": new Date("2026-01-25T18:00:00Z")
        },
        "reglas": { "tabaco": true, "mascota": "TODAS" },
        "participantes": [1, 2, 3, 4],
        "etapas": [
            {
                "idDestino": 1,
                "nombreDestino": "Picos de Europa",
                "horaInicio": "09:00",
                "duracionMinutos": 300
            },
            {
                "idDestino": 2,
                "nombreDestino": "Camino de Santiago",
                "horaInicio": "14:00",
                "duracionMinutos": 180
            }
        ]
    },
    {
        "_id": 2,
        "nombre": "Escapada a la Costa",
        "descripcion": "Fin de semana relajante en la Costa Brava",
        "idCreador": 2,
        "maxParticipantes": 4,
        "fechas": {
            "inicio": new Date("2026-02-15T10:00:00Z"),
            "fin": new Date("2026-02-17T20:00:00Z")
        },
        "reglas": { "tabaco": false, "mascota": "COMPAÑÍA" },
        "participantes": [2, 4],
        "etapas": [
            {
                "idDestino": 3,
                "nombreDestino": "Costa Brava",
                "horaInicio": "10:00",
                "duracionMinutos": 480
            }
        ]
    }
]);

print("Base de datos traveltogether inicializada correctamente");
print("Usuarios insertados: " + db.Usuario.countDocuments());
print("Destinos insertados: " + db.Destino.countDocuments());
print("Viajes insertados: " + db.Viaje.countDocuments());
