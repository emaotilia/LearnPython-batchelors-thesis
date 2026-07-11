import {
    userRepository,
    roleRepository,
    hintRepository,
    testRepository,
    courseRepository,
    sectionRepository,
    studentRepository,
    exerciseRepository,
    categoryRepository,
    laboratoryRepository,
    difficultyRepository,
    changeEmailRepository,
    pendingUserRepository,
    administratorRepository,
    changePasswordRepository,
    trainingExerciseRepository,
    laboratoryExerciseRepository,
    exerciseSubmissionRepository,
} from '../repositories/index.js';

import UserService from './user-service.js';
import RoleService from './role-service.js';
import HintService from './hint-service.js';
import TestService from './test-service.js';
import CodeService from './code-service.js';
import CourseService from './course-service.js';
import StudentService from './student-service.js';
import SectionService from './section-service.js';
import ExerciseService from './exercise-service.js';
import CategoryService from './category-service.js';
import DifficultyService from './difficulty-service.js';
import LaboratoryService from './laboratory-service.js';
import StatisticsService from './statistics-service.js';
import PendingUserService from './pending-user-service.js';
import ChangeEmailService from './change-email-service.js';
import AdministratorService from './administrator-service.js';
import ChangePasswordService from './change-password-service.js';
import TrainingExerciseService from './training-exercise-service.js';
import LaboratoryExerciseService from './laboratory-exercise-service.js';
import ExerciseSubmissionService from './exercise-submission-service.js';

export const roleService = new RoleService(roleRepository);
export const userService = new UserService(userRepository);
export const hintService = new HintService(hintRepository);
export const testService = new TestService(testRepository);
export const codeService = new CodeService(exerciseRepository);
export const courseService = new CourseService(courseRepository);
export const studentService = new StudentService(studentRepository);
export const sectionService = new SectionService(sectionRepository);
export const exerciseService = new ExerciseService(exerciseRepository);
export const categoryService = new CategoryService(categoryRepository);
export const laboratoryService = new LaboratoryService(laboratoryRepository);
export const difficultyService = new DifficultyService(difficultyRepository);
export const changeEmailService = new ChangeEmailService(changeEmailRepository);
export const pendingUserService = new PendingUserService(pendingUserRepository);
export const statisticsService = new StatisticsService(exerciseSubmissionRepository);
export const administratorService = new AdministratorService(administratorRepository);
export const changePasswordService = new ChangePasswordService(changePasswordRepository);
export const exerciseSubmissionService = new ExerciseSubmissionService(exerciseSubmissionRepository);
export const trainingExerciseService = new TrainingExerciseService(trainingExerciseRepository, exerciseSubmissionRepository);
export const laboratoryExerciseService = new LaboratoryExerciseService(laboratoryExerciseRepository, exerciseSubmissionRepository);