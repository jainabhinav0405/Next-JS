import { RESPONSE_PASSTHROUGH_METADATA } from "@nestjs/common/constants";

export const BASE_URL='/e-learn/api/v1/'

export const ERROR_MESSAGE = {
  BAD_REQUEST: 'Invalid request data',
  USER_EXISTS: 'User already exists',
  RESOURCE_NOT_FOUND: 'Resource not found',
  USER_NOT_FOUND: 'User not found',
  INVALID_CREDENTIALS: 'Invalid username or password',
  MISSING_FIELDS: 'Required fields are missing',
  UNAUTHORIZED: 'Unauthorized access',
  INTERNAL_ERROR: 'Something went wrong, please try again later',
  NOT_ALLOWED:'Operation Not Allowed'
};

export const RESPONSE_MESSAGE = {
// auth
USER_REGISTERED: 'User registered successfully',
LOGIN_SUCCESS: 'Login successful',
LOGOUT_SUCCESS: 'Logout successful',

// courses
COURSE_CREATED: 'Course created successfully',
COURSE_UPDATED: 'Course updated successfully',
COURSE_DELETED: 'Course deleted successfully',

// lessons
LESSON_CREATED: 'Lesson created successfully',
LESSON_UPDATED: 'Lesson updated successfully',
LESSON_DELETED: 'Lesson deleted successfully',

// enrollment
ENROLLED_SUCCESSFULLY: 'User enrolled in course successfully',
ALREADY_ENROLLED: 'User already enrolled in this course',

// feedback
FEEDBACK_SUBMITTED: 'Feedback submitted successfully',
FEEDBACK_UPDATED: 'Feedback updated successfully',

// lesson completion
LESSON_MARKED_COMPLETED: 'Lesson marked as completed',
LESSON_ALREADY_COMPLETED: 'Lesson already marked as completed',

// generic
RESOURCE_CREATED: 'Resource created successfully',
RESOURCE_UPDATED: 'Resource updated successfully',
RESOURCE_DELETED: 'Resource deleted successfully',
FETCH_SUCCESS: 'Data fetched successfully',
};