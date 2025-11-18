<h1>Education Platform API</h1>
<p>API Documentation for managing an online education platform.</p>

<h2>Functionalities</h2>

<h3>Student</h3>
  <ul>
    <li>Browse all courses</li>
    <li>View course details</li>
    <li>Enroll in a course</li>
    <li>View my courses</li>
    <li>Complete a lesson</li>
    <li>View lesson status</li>
    <li>Next recommended course</li>
    <li>Leave feedback</li>
    <li>Track progress of each course enrolled in</li>
  </ul>

<h3>Instructor</h3>
  <ul>
    <li>Create a course</li>
    <li>Add/delete/edit a course</li>
    <li>View enrollment stats</li>
    <li>View feedback</li>
  </ul>

<h3>System Functions</h3>
  <ul>
    <li>Authentication</li>
    <li>RBAC (Role-Based Access Control)</li>
    <li>Progress tracking</li>
    <li>Feedback management</li>
    <li>Recommendation engine</li>
  </ul>

  <section>
    <h2>Entities</h2>
      <ul>
        <li>User</li>
        <li>Course</li>
        <li>Lesson</li>
        <li>Feedback</li>
      </ul>
  </section>

  <section>
    <h2>Models</h2>
      <ul>
        <li>User</li>
        <li>Lesson</li>
        <li>Course</li>
        <li>Enrollment</li>
        <li>Lesson Completion</li>
        <li>Feedback</li>
      </ul>
    </section>

  <section>
    <h2>Associations</h2>
      <ul>
        <li>User (many-to-many) Courses through Enrollment</li>
          <li>Course (has many) Feedbacks</li>
          <li>Course (has many) Lessons</li>
          <li>User (has many) Enrollments (has many) Lesson Completions</li>
      </ul>
  </section>

  <section>
    <h2>Guards</h2>
    <ul>
      <li>JWT Auth Guard (with Passport strategy)</li>
      <li>Roles Guard</li>
    </ul>
  </section>

  <section>
    <h2>Roles</h2>
    <ul>
      <li>Student</li>
      <li>Instructor</li>
      <li>Admin</li>
    </ul>
  </section>

  <section>
    <h2>Modules</h2>
      <ul>
        <li>Auth</li>
        <li>User</li>
        <li>Lesson</li>
        <li>Course</li>
        <li>Feedback</li>
        <li>Enrollment</li>
      </ul>
  </section>
