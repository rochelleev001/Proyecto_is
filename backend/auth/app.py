from flask import Flask
from flask_cors import CORS
from models import db
from routes import bp
import os
from dotenv import load_dotenv
import time
import mysql.connector
from sqlalchemy import create_engine
from sqlalchemy.exc import OperationalError

# Carga las variables del archivo .env
load_dotenv()

app = Flask(__name__)
CORS(app)

# Configuración desde variables de entorno
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URI') 
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY')  # ¡Nueva línea clave!

# Conexión directa MySQL para verificación
def verificar_conexion_mysql():
    try:
        conexion = mysql.connector.connect(
            user=os.getenv('DB_USER'),
            password=os.getenv('DB_PASSWORD'),
            host=os.getenv('DB_HOST'),
            port=os.getenv('DB_PORT'),
            database=os.getenv('DB_NAME'),
            ssl_disabled=True  # O configura SSL adecuadamente
        )
        print("✅ Conexión directa a MySQL exitosa!")
        return True
    except Exception as e:
        print(f"❌ Error en conexión directa MySQL: {e}")
        return False


#Inicializar SQLAlchemy
db.init_app(app)
app.register_blueprint(bp)

# Verifica ambas conexiones al iniciar
with app.app_context():
    if verificar_conexion_mysql():
        print("Verificando conexión SQLAlchemy...")
        db.create_all()  # Esto usará tu DATABASE_URI configurada

def wait_for_db():
    engine = create_engine(app.config['SQLALCHEMY_DATABASE_URI'])
    max_retries = 5
    retry_delay = 5
    
    for _ in range(max_retries):
        try:
            with engine.connect():
                return True
        except OperationalError:
            print("Esperando a que la DB esté lista...")
            time.sleep(retry_delay)
    
    raise Exception("No se pudo conectar a la DB después de varios intentos")

with app.app_context():
    wait_for_db()  
    db.create_all()


if __name__ == '__main__':
    app.run(host='0.0.0.0')
