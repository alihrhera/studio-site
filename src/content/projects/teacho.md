---
name: Teacho
publicName: Teacho
permission: true
ownedByStudio: true
layers: [mobile, api, dashboard]
summary: An education platform with a web dashboard for teachers and a mobile app for students.
role: Mobile app, API and dashboard
color: "#bcc4e4"
order: 2
problem: Courses, students and progress lived in separate tools, so nobody had one view of a learner.
solution: A teacher dashboard and a mobile app for students, both on one shared API.
ar:
  publicName: "Teacho"
  summary: "منصة تعليمية بلوحة تحكم ويب للمعلمين وتطبيق موبايل للطلاب."
  role: "تطبيق موبايل وواجهة API ولوحة تحكم"
  problem: "كانت الدورات والطلاب والتقدّم في أدوات منفصلة، فلا توجد صورة واحدة عن كل متعلّم."
  solution: "لوحة تحكم للمعلمين وتطبيق موبايل للطلاب، وكلاهما يعمل على واجهة API واحدة مشتركة."
  alts: []
fragment:
  kind: phone
  title: My courses
  rows:
    - ["Lesson 3", "Fractions"]
    - ["Lesson 4", "Decimals"]
    - ["Quiz", "Not started"]
    - ["Lesson 5", "Locked"]
  nav: ["Courses", "Quizzes", "Profile"]
screens:
  api:
    - ["GET", "/v1/courses"]
    - ["POST", "/v1/enrollments"]
    - ["PATCH", "/v1/quizzes/:id"]
  dashboard:
    - ["Lesson 5", "Draft"]
    - ["Fractions quiz", "Published"]
    - ["Class 3B", "28 students"]
---
