from pydantic import BaseModel

class Papa(BaseModel):
    categoria: str
    confianza: float
    fecha: str
    imagen_url: str = ""