from flask import Flask
from flask_cors import CORS
from models import db
from routes import bp
import os
from dotenv import load_dotenv
from verificar import verificar_conexion_mysql, wait_for_db

load_dotenv()

app = Flask(__name__)
CORS(app)

app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URI')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY')

db.init_app(app)
app.register_blueprint(bp)

with app.app_context():
    if verificar_conexion_mysql():
        wait_for_db(app.config['SQLALCHEMY_DATABASE_URI'])
        db.create_all()

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
