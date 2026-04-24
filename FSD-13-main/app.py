import os

from flask import Flask, jsonify, request
from flask_marshmallow import Marshmallow
from flask_sqlalchemy import SQLAlchemy
from marshmallow import fields

app = Flask(__name__)



db_url = os.environ.get('DATABASE_URL')

if db_url:
    
    if db_url.startswith("postgres://"):
        db_url = db_url.replace("postgres://", "postgresql://", 1)
    
    if "sslmode" not in db_url:
        db_url += "?sslmode=require"
else:
    
    
    db_url = 'mysql+mysqlconnector://student_admin:your_password@localhost/school_db'

app.config['SQLALCHEMY_DATABASE_URI'] = db_url
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)
ma = Marshmallow(app)


class Student(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)
    age = db.Column(db.Integer)

    def __init__(self, name, email, age):
        self.name = name
        self.email = email
        self.age = age


class StudentSchema(ma.Schema):
    id = fields.Int(dump_only=True)
    name = fields.Str(required=True)
    email = fields.Str(required=True)
    age = fields.Int(required=True)

    class Meta:
        fields = ("id", "name", "email", "age")

student_schema = StudentSchema()
students_schema = StudentSchema(many=True)



with app.app_context():
    db.create_all()



@app.route('/')
def home():
    return jsonify({"message": "Student API is running. Use /student endpoint."})

@app.route('/student', methods=['POST'])
def add_student():
    try:
        name = request.json['name']
        email = request.json['email']
        age = request.json['age']
        
        new_student = Student(name, email, age)
        db.session.add(new_student)
        db.session.commit()
        return student_schema.jsonify(new_student), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route('/student', methods=['GET'])
def get_students():
    all_students = Student.query.all()
    return students_schema.jsonify(all_students)

@app.route('/student/<int:id>', methods=['PUT'])
def update_student(id):
    student = db.session.get(Student, id)
    if not student:
        return jsonify({"message": "Student not found"}), 404
    
    student.name = request.json.get('name', student.name)
    student.email = request.json.get('email', student.email)
    student.age = request.json.get('age', student.age)
    
    db.session.commit()
    return student_schema.jsonify(student)

@app.route('/student/<int:id>', methods=['DELETE'])
def delete_student(id):
    student = db.session.get(Student, id)
    if not student:
        return jsonify({"message": "Student not found"}), 404
        
    db.session.delete(student)
    db.session.commit()
    return jsonify({"message": "Student deleted successfully"})

if __name__ == '__main__':
    
    app.run(debug=True, host='0.0.0.0', port=5000)