import { v4 as uuidv4 } from "uuid";
import { CourseModule, type KambazDbData } from "../Database";

export default function ModulesDao(db: KambazDbData) {
  function findModulesForCourse(courseId: string) {
    const { modules } = db;
    return modules.filter((module) => module.course === courseId);
  }

  function createModule(module: CourseModule) {
    const newModule = { ...module, _id: uuidv4() };
    db.modules = [...db.modules, newModule];
    return newModule;
  }

  function deleteModule(moduleId: string) {
    const { modules } = db;
    db.modules = modules.filter((module) => module._id !== moduleId);
  }

  function updateModule(moduleId: string, moduleUpdates: Partial<CourseModule>) {
    const { modules } = db;
    const module = modules.find((module) => module._id === moduleId);
    Object.assign(module, moduleUpdates);
    return module;
  }

  return { 
    findModulesForCourse,
    createModule,
    deleteModule,
    updateModule
   };
}