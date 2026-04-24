## Aim
To design and implement a backend RESTful API using the Flask framework in Python, integrated with a MariaDB/MySQL database for performing CRUD (Create, Read, Update, Delete) operations on student records.

---

## Steps
1.  **Environment Setup:** Install Python, MariaDB, and Postman on Arch Linux. Create a virtual environment and install `flask`, `flask-sqlalchemy`, and `flask-marshmallow`.
2.  **Database Configuration:** Initialize MariaDB, create a `school_db` database, and configure user permissions.
3.  **Model Definition:** Create a `Student` class using SQLAlchemy to map Python objects to the MySQL `student` table.
4.  **Schema Serialization:** Define a `StudentSchema` using Marshmallow to convert database objects into JSON format.
5.  **Route Implementation:** * `POST /student`: Create new records.
    * `GET /student`: Retrieve all records.
    * `PUT /student/<id>`: Update existing student data.
    * `DELETE /student/<id>`: Remove records.
6.  **Testing:** Execute the server and use Postman to send HTTP requests and verify database persistence.

---

## Learning Outcomes
* **Backend Mastery:** Gained hands-on experience in building a REST API using the Flask micro-framework.
* **ORM Integration:** Learned how to use SQLAlchemy for database interaction without writing raw SQL.
* **Data Serialization:** Understood the role of Marshmallow in converting complex data types to JSON.
* **Linux System Admin:** Mastered MariaDB service management and package configuration on Arch Linux.
* **API Debugging:** Developed skills in testing endpoints and troubleshooting status codes (e.g., `ECONNREFUSED`) using Postman.