import courses from "./courses.json";
import modules from "./modules.json";
import assignments from "./assignments.json";
import users from "./users.json";
import enrollments from "./enrollments.json";

// same type decls as in frontend stores
export type AsmItemData = {
    "_id": string;
    "title": string;
    "course": string;
    "description": string;
    "points"?: number;
    "due"?: string;
    available?: string;
};

export type Course = (typeof courses)[number];

export type UserEnrollData = { "_id": string, "user": string, "course": string };

export type Lesson = {
  _id: string;
  name: string;
  description: string;
  module: string;
};
export type CourseModule = {
  _id: string;
  name: string;
  description: string;
  course: string;
  lessons?: Lesson[];
  editing?: boolean;
};

export type User = {
    "_id": string,
    "username": string,
    "password": string,
    "firstName"?: string,
    "lastName"?: string,
    "email"?: string,
    "role"?: string,
    "loginId"?: string,
    "section"?: string,
    "lastActivity"?: string,
    "totalActivity"?: string
};

export type KambazDbData = {
    courses: Course[],
    modules: CourseModule[],
    assignments: AsmItemData[],
    users: User[],
    enrollments: UserEnrollData[]
}


export default { courses, modules, assignments, users, enrollments };