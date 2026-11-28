import { v4 as uuidv4 } from "uuid";
import { KambazDbData, type UserEnrollData } from "../Database";

export default function EnrollmentsDao(db: KambazDbData) {

  const listEnrollments = () => {
    return db.enrollments;
  };
  
  function enrollUserInCourse(userId: string, courseId: string) {
    const { enrollments } = db;
    enrollments.push({ _id: uuidv4(), user: userId, course: courseId });
    return enrollments;
  }

  function unenrollFromCourse(userId: string, courseId: string) {
    db.enrollments = db.enrollments.filter((rec) => !(rec.user == userId && rec.course == courseId));
    return db.enrollments;
  }

  return {enrollUserInCourse, unenrollFromCourse, listEnrollments};

}