const { ObjectId } = require("mongodb");
const database = require("../config/database");

exports.getStudents = async (req, res) => {

    const db = database.db();

    const students = await db
        .collection("students")
        .find()
        .toArray();

    res.json(students);
};

exports.addStudent = async (req, res) => {

    const db = database.db();

    const student = {
        name: req.body.name,
        email: req.body.email,
        course: req.body.course
    };

    const result = await db
        .collection("students")
        .insertOne(student);

    res.json(result);
};

exports.deleteStudent = async (req, res) => {

    const db = database.db();

    const id = req.params.id;

    const result = await db
        .collection("students")
        .deleteOne({ _id: new ObjectId(id) });

    res.json(result);
};