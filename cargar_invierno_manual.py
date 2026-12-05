import os
from dotenv import load_dotenv
from pymongo import MongoClient

# 1. Conexión a MongoDB
load_dotenv()
MONGO_URI = os.getenv("MONGO_URI") or os.getenv("MONGODB_URI")

if not MONGO_URI:
    raise ValueError("❌ Falta MONGO_URI en el .env")

cliente = MongoClient(MONGO_URI)
db = cliente["chatbot_Goku_lab"]
coleccion = db["eventos"]

# Imagen por defecto si no hay una específica
IMG_DEFAULT = "https://media.gokulab.mx/Galery/invierno-2-2026.jpg"
# Imagen del campamento de invierno (Asegúrate de subirla a R2 con este nombre)
IMG_INVIERNO = "https://media.gokulab.mx/Galery/invierno-2026.jpg"

# 2. Los datos exactos del PDF
EVENTOS_INVIERNO = [
    {
        "id": "invierno-trineo-scratch",
        "titulo": "Campamento de Invierno: El Trineo Volador en Scratch",
        "descripcion": "Taller de programación en Scratch para crear un trineo volador. (Parte del Campamento de Invierno).",
        "fecha": "2026-12-07",
        "hora": "12:00 PM - 3:00 PM",
        "lugar": "GŌKU LAB – CDMX (Naucalpan)",
        "tipo": "interno",
        "audiencia": ["kids"],
        "link": "https://wa.me/5612668168?text=Hola,%20me%20interesa%20el%20taller%20de%20El%20Trineo%20Volador",
        "precio": "$400",
        "destacado": False,
        "imagen": IMG_INVIERNO
    },
    {
        "id": "invierno-pinata-scratch",
        "titulo": "Campamento de Invierno: Crea tu mini piñata",
        "descripcion": "Taller creativo para diseñar y crear una mini piñata digital. (Parte del Campamento de Invierno).",
        "fecha": "2026-12-08",
        "hora": "12:00 PM - 3:00 PM",
        "lugar": "GŌKU LAB – CDMX (Naucalpan)",
        "tipo": "interno",
        "audiencia": ["kids"],
        "link": "https://wa.me/5612668168?text=Hola,%20me%20interesa%20el%20taller%20de%20la%20mini%20pi%C3%B1ata",
        "precio": "$400",
        "destacado": False,
        "imagen": IMG_INVIERNO
    },
    {
        "id": "invierno-juguetes-roblox",
        "titulo": "Campamento de Invierno: Fábrica de juguetes en Roblox",
        "descripcion": "Crea una fábrica de juguetes dentro de Roblox Studio. (Parte del Campamento de Invierno).",
        "fecha": "2026-12-09",
        "hora": "12:00 PM - 3:00 PM",
        "lugar": "GŌKU LAB – CDMX (Naucalpan)",
        "tipo": "interno",
        "audiencia": ["kids", "teens"],
        "link": "https://wa.me/5612668168?text=Hola,%20me%20interesa%20el%20taller%20de%20la%20f%C3%A1brica%20de%20juguetes",
        "precio": "$400",
        "destacado": False,
        "imagen": IMG_INVIERNO
    },
    {
        "id": "invierno-salva-navidad",
        "titulo": "Campamento de Invierno: Salva la Navidad (HTML, CSS, JS)",
        "descripcion": "Taller de desarrollo web para crear una página navideña interactiva. (Parte del Campamento de Invierno).",
        "fecha": "2026-12-11",
        "hora": "12:00 PM - 3:00 PM",
        "lugar": "GŌKU LAB – CDMX (Naucalpan)",
        "tipo": "interno",
        "audiencia": ["kids", "teens"],
        "link": "https://wa.me/5612668168?text=Hola,%20me%20interesa%20el%20taller%20de%20Salva%20la%20Navidad",
        "precio": "$400",
        "destacado": False,
        "imagen": IMG_INVIERNO
    },
    {
        "id": "invierno-villa-roblox",
        "titulo": "Campamento de Invierno: Villa navideña en Roblox",
        "descripcion": "Construye y decora una villa navideña completa en Roblox. (Parte del Campamento de Invierno).",
        "fecha": "2026-12-14",
        "hora": "12:00 PM - 3:00 PM",
        "lugar": "GŌKU LAB – CDMX (Naucalpan)",
        "tipo": "interno",
        "audiencia": ["kids", "teens"],
        "link": "https://wa.me/5612668168?text=Hola,%20me%20interesa%20el%20taller%20de%20la%20villa%20navide%C3%B1a",
        "precio": "$400",
        "destacado": False,
        "imagen": IMG_INVIERNO
    },
    {
        "id": "invierno-figuras-yeso",
        "titulo": "Campamento de Invierno: Pintura de figuras de yeso",
        "descripcion": "Taller de pintura y expresión artística con figuras de yeso. (Parte del Campamento de Invierno).",
        "fecha": "2026-12-15",
        "hora": "12:00 PM - 3:00 PM",
        "lugar": "GŌKU LAB – CDMX (Naucalpan)",
        "tipo": "interno",
        "audiencia": ["kids"],
        "link": "https://wa.me/5612668168?text=Hola,%20me%20interesa%20el%20taller%20de%20pintura%20de%20yeso",
        "precio": "$400",
        "destacado": False,
        "imagen": IMG_INVIERNO
    },
    {
        "id": "invierno-obby-roblox",
        "titulo": "Campamento de Invierno: Obby navideño en Roblox",
        "descripcion": "Diseña y programa un obstáculo (Obby) con temática navideña. (Parte del Campamento de Invierno).",
        "fecha": "2026-12-16",
        "hora": "12:00 PM - 3:00 PM",
        "lugar": "GŌKU LAB – CDMX (Naucalpan)",
        "tipo": "interno",
        "audiencia": ["kids", "teens"],
        "link": "https://wa.me/5612668168?text=Hola,%20me%20interesa%20el%20taller%20del%20obby%20navide%C3%B1o",
        "precio": "$400",
        "destacado": False,
        "imagen": IMG_INVIERNO
    },
    {
        "id": "invierno-esferas",
        "titulo": "Campamento de Invierno: Decoración de esferas",
        "descripcion": "Crea diseños únicos para decorar esferas navideñas. (Parte del Campamento de Invierno).",
        "fecha": "2026-12-18",
        "hora": "12:00 PM - 3:00 PM",
        "lugar": "GŌKU LAB – CDMX (Naucalpan)",
        "tipo": "interno",
        "audiencia": ["kids"],
        "link": "https://wa.me/5612668168?text=Hola,%20me%20interesa%20el%20taller%20de%20decoraci%C3%B3n%20de%20esferas",
        "precio": "$400",
        "destacado": False,
        "imagen": IMG_INVIERNO
    },
    {
        "id": "invierno-video-navideno",
        "titulo": "Campamento de Invierno: Edita tu video navideño",
        "descripcion": "Aprende a editar un video con temática navideña para compartir en redes. (Parte del Campamento de Invierno).",
        "fecha": "2026-12-21",
        "hora": "12:00 PM - 3:00 PM",
        "lugar": "GŌKU LAB – CDMX (Naucalpan)",
        "tipo": "interno",
        "audiencia": ["kids", "teens"],
        "link": "https://wa.me/5612668168?text=Hola,%20me%20interesa%20el%20taller%20de%20edici%C3%B3n%20de%20video",
        "precio": "$400",
        "destacado": False,
        "imagen": IMG_INVIERNO
    },
    {
        "id": "invierno-personaje-navideno",
        "titulo": "Campamento de Invierno: Arma tu personaje navideño",
        "descripcion": "Crea un personaje digital y dale vida en un entorno de programación. (Parte del Campamento de Invierno).",
        "fecha": "2026-12-22",
        "hora": "12:00 PM - 3:00 PM",
        "lugar": "GŌKU LAB – CDMX (Naucalpan)",
        "tipo": "interno",
        "audiencia": ["kids"],
        "link": "https://wa.me/5612668168?text=Hola,%20me%20interesa%20el%20taller%20del%20personaje%20navide%C3%B1o",
        "precio": "$400",
        "destacado": False,
        "imagen": IMG_INVIERNO
    },
    {
        "id": "invierno-lluvia-regalos",
        "titulo": "Campamento de Invierno: Lluvia de regalos en JavaScript",
        "descripcion": "Programa una animación interactiva de regalos cayendo usando JavaScript. (Parte del Campamento de Invierno).",
        "fecha": "2026-12-23",
        "hora": "12:00 PM - 3:00 PM",
        "lugar": "GŌKU LAB – CDMX (Naucalpan)",
        "tipo": "interno",
        "audiencia": ["kids", "teens"],
        "link": "https://wa.me/5612668168?text=Hola,%20me%20interesa%20el%20taller%20de%20lluvia%20de%20regalos",
        "precio": "$400",
        "destacado": False,
        "imagen": IMG_INVIERNO
    },
    {
        "id": "campamento-invierno-pase-polar",
        "titulo": "Pase Polar Ilimitado: Campamento de Invierno",
        "descripcion": "Acceso ilimitado a todos los talleres del campamento del 7 al 23 de diciembre. Incluye 3 MSI.",
        "fecha": "2026-12-07",
        "hora": "12:00 PM - 3:00 PM",
        "lugar": "GŌKU LAB – CDMX (Naucalpan)",
        "tipo": "interno",
        "audiencia": ["kids", "teens"],
        "link": "https://wa.me/5612668168?text=Hola,%20me%20interesa%20el%20Pase%20Polar%20Ilimitado",
        "precio": "$1,999",
        "destacado": True,
        "imagen": IMG_INVIERNO
    }
]

print("🔄 Cargando eventos de invierno...")

for ev in EVENTOS_INVIERNO:
    coleccion.update_one(
        {"id": ev["id"]},
        {"$set": ev},
        upsert=True
    )
    print(f"✅ Insertado/Actualizado: {ev['titulo']}")

print("\n🎉 ¡Eventos de invierno cargados exitosamente!")