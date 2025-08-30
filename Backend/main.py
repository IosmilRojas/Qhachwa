from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from modelos import Papa
from base_datos import db
from clasificador import clasificar_imagen
from datetime import datetime

app = FastAPI(title="Qhachwa API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"mensaje": "¡API de Qhachwa funcionando!"}

@app.post("/clasificar")
async def clasificar_papa(file: UploadFile = File(...)):
    imagen_bytes = await file.read()
    resultado = clasificar_imagen(imagen_bytes)
    papa = Papa(
        categoria=resultado["categoria"],
        confianza=resultado["confianza"],
        fecha=datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        imagen_url=""  # Aquí podrías guardar la imagen y poner la URL
    )
    # Guardar en MongoDB
    await db.papas.insert_one(papa.dict())
    return papa

@app.get("/papas")
async def listar_papas():
    papas = await db.papas.find().to_list(100)
    return papas

@app.get("/health")
def health_check():
    return {"status": "OK"}

@app.get("/test-db")
async def test_db():
    try:
        info = await db.command("ping")
        return {"status": "Conexión exitosa", "info": info}
    except Exception as e:
        return {"status": "Error", "error": str(e)}

from base_datos import db

# Ejemplo para guardar y consultar papas debe hacerse dentro de funciones async.
# Por ejemplo, revisa los endpoints /clasificar y /papas arriba para el uso correcto.