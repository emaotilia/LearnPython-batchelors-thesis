import asyncHandler from 'express-async-handler';

import { extractFirstNumber } from '../../utils/regex.js';

class CourseController {
    constructor(courseService) {
        this.courseService = courseService;
    }

    getAll = asyncHandler(async (_req, res) => {
        const courses = await this.courseService.getAll();

        const coursesOrdered = courses.sort((firstCourse, secondCourse) => {
            const firstCourseNumber = extractFirstNumber(firstCourse.name);
            const secondCourseNumber = extractFirstNumber(secondCourse.name);

            return firstCourseNumber - secondCourseNumber;
        });

        const coursesFormatted = coursesOrdered.map(({ id, name, administrator }) => (
            {
                id,
                name,
                uploadedBy: `${administrator.user.lastName} ${administrator.user.firstName}`
            }
        ))

        res.json(coursesFormatted);
    })
}

export default CourseController;