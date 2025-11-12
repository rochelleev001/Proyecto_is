from flask import Flask
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from dotenv import load_dotenv
import os
from routes import main,talleres_bp
from verificar import verificar_conexion_mysql
from extensions import db  # 👈 Importar desde extensions

load_dotenv()

def create_app():
    app = Flask(__name__)
    CORS(app)

    DB_USER = os.getenv('DB_USER')
    DB_PASSWORD = os.getenv('DB_PASSWORD')
    DB_HOST = os.getenv('DB_HOST')
    DB_PORT = os.getenv('DB_PORT', '3306')
    DB_NAME = os.getenv('DB_NAME')

    app.config['SQLALCHEMY_DATABASE_URI'] = f'mysql+mysqlconnector://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    db.init_app(app)
    app.register_blueprint(main)
    app.register_blueprint(talleres_bp) 

    return app

if __name__ == '__main__':
    verificar_conexion_mysql()
    app = create_app()
    app.run(host='0.0.0.0', port=5000)
