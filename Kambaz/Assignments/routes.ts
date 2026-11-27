import AssignmentsDao from "./dao";
export default function AssignmentRoutes(app, db) {
  const dao = AssignmentsDao(db);

  const findAssignmentsForCourse = (req, res) => {
    res.json(dao.findAssignmentsForCourse(req.params.courseId));
  };
  app.get("/api/courses/:courseId/assignments", findAssignmentsForCourse);

  const createAssignmentForCourse = (req, res) => {
    const created = dao.createAssignment({
      ...req.body,
      course: req.params.courseId,
    });
    res.json(created);
  };
  app.post("/api/courses/:courseId/assignments", createAssignmentForCourse);

  const updateAssignment = (req, res) => {
    res.json(dao.updateAssignment(req.params.assignmentId, req.body));
  };
  app.put("/api/assignments/:assignmentId", updateAssignment);
  
  const deleteAssignment = (req, res) => {
    dao.deleteAssignment(req.params.assignmentId);
    res.sendStatus(200);
  };
  app.delete("/api/assignments/:assignmentId", deleteAssignment);
}