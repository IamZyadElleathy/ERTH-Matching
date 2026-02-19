// ============================
// ERTH MATCHING — Core Logic
// ============================

const NMU_FACULTIES = [
  'Business', 'Law', 'Engineering', 'Computer Science and Engineering',
  'Science', 'Medicine', 'Dentistry', 'Pharmacy', 'Applied Health Sciences',
  'Nursing', 'Textile Science and Engineering', 'Social Sciences and Humanities',
  'Media and Communication', 'Physical Therapy', 'Postgraduate Studies'
];

const COURSES_BY_FACULTY = {
  'Computer Science and Engineering': [
    'Structured Programming', 'Physics II', 'Biophysics', 'Analytical Geometry & Calculus',
    'Object-Oriented Programming', 'Electric & Electronic Circuits', 'Statistics', 'Mathematics II',
    'Biology II', 'Data Structures', 'Logic Design', 'Artificial Intelligence',
    'Differential Equations & Numerical Analysis', 'Probability and Statistics', 'Linear Algebra',
    'Field Training 1 in Computer Sciences', 'Field Training 1 in Biomedical Informatics',
    'Genomics and Proteomics', 'Design & Analysis of Algorithms',
    'Computer Architecture & Organization', 'Discrete Mathematics', 'Machine Learning',
    'Database Systems', 'Software Engineering', 'Human Physiology', 'Web Programming',
    'Operating System', 'Computer Network', 'Image Processing',
    'Introduction to Parallel Computing', 'Security of Information Systems',
    'Natural Language Processing', 'Data Mining', 'Field Training 1 in AI Science',
    'Introduction to Bioinformatics', 'Biomedical Data Acquisition',
    'Theory of Computation and Compilers', 'Mobile Development', 'Advanced Database Systems',
    'System Analysis & Design', 'Computer Graphics', 'Field Training 2 in Computer Sciences',
    'Knowledge-Based Systems', 'Optimization Techniques', 'Neural Network',
    'Field Training 2 in AI Sciences', 'Field Training 2 in Biomedical Informatics',
    'Clinical Informatics', 'Biomedical Statistics', 'Big Data Analytics 1', 'Computer Vision',
    'Cloud Computing', 'Advanced Software Engineering', 'Distributed Information Systems',
    'Interactive Multimedia', 'Graduation Project 1', 'Advanced Machine Learning', 'Deep Learning',
    'Intelligent Recommender Systems', 'Biomedical Information Systems', 'Medical Image Informatics',
    'Introduction to Cyber Security', 'Selected Topics in Big Data', 'Parallel Programming',
    'Parallel and Distributed Systems', 'Advanced Web Programming', 'Mixed Augmented Reality',
    'Graduation Project 2', 'Genome Regulation', 'Structural Bioinformatics'
  ],
  'Engineering': [
    'Mathematics I', 'Physics I', 'Chemistry', 'Engineering Drawing', 'Mechanics',
    'Thermodynamics', 'Fluid Mechanics', 'Materials Science', 'Electrical Engineering',
    'Electronics', 'Control Systems', 'Structural Analysis', 'Manufacturing Processes',
    'Heat Transfer', 'Machine Design', 'Engineering Economy', 'Project Management',
    'Graduation Project 1', 'Graduation Project 2'
  ],
  'Business': [
    'Principles of Management', 'Microeconomics', 'Macroeconomics', 'Financial Accounting',
    'Marketing Principles', 'Business Statistics', 'Organizational Behavior',
    'Financial Management', 'Operations Management', 'Human Resource Management',
    'Business Ethics', 'Strategic Management', 'Entrepreneurship', 'International Business',
    'Digital Marketing', 'Investment & Portfolio Management', 'Graduation Project'
  ],
  'Law': [
    'Introduction to Law', 'Civil Law', 'Criminal Law', 'Constitutional Law',
    'Administrative Law', 'Commercial Law', 'International Law', 'Labor Law',
    'Family Law', 'Procedural Law', 'Legal Research Methods', 'Intellectual Property Law',
    'Human Rights Law', 'Graduation Project'
  ],
  'Medicine': [
    'Anatomy', 'Physiology', 'Biochemistry', 'Histology', 'Microbiology',
    'Pathology', 'Pharmacology', 'Community Medicine', 'Internal Medicine',
    'Surgery', 'Obstetrics & Gynecology', 'Pediatrics', 'Psychiatry',
    'Radiology', 'Ophthalmology', 'Dermatology', 'Clinical Rotations'
  ],
  'Dentistry': [
    'Dental Anatomy', 'Oral Physiology', 'Oral Pathology', 'Periodontology',
    'Oral Surgery', 'Conservative Dentistry', 'Prosthodontics', 'Orthodontics',
    'Pedodontics', 'Radiology', 'Community Dentistry', 'Clinical Training'
  ],
  'Pharmacy': [
    'General Chemistry', 'Organic Chemistry', 'Pharmaceutical Chemistry', 'Pharmacognosy',
    'Microbiology', 'Pharmacology', 'Pharmaceutics', 'Pharmaceutical Analysis',
    'Clinical Pharmacy', 'Toxicology', 'Drug Metabolism', 'Graduation Project'
  ],
  'Applied Health Sciences': [
    'Human Anatomy', 'Physiology', 'Medical Terminology', 'Nutrition Science',
    'Epidemiology', 'Health Informatics', 'Laboratory Techniques', 'Medical Imaging',
    'Public Health', 'Healthcare Management', 'Research Methods', 'Graduation Project'
  ],
  'Nursing': [
    'Fundamentals of Nursing', 'Anatomy & Physiology', 'Pharmacology', 'Medical-Surgical Nursing',
    'Maternity Nursing', 'Pediatric Nursing', 'Psychiatric Nursing', 'Community Health Nursing',
    'Critical Care Nursing', 'Nursing Research', 'Leadership in Nursing', 'Clinical Training'
  ],
  'Science': [
    'General Mathematics', 'General Physics', 'General Chemistry', 'General Biology',
    'Organic Chemistry', 'Inorganic Chemistry', 'Analytical Chemistry', 'Biochemistry',
    'Genetics', 'Cell Biology', 'Environmental Science', 'Research Methods', 'Graduation Project'
  ],
  'Physical Therapy': [
    'Anatomy', 'Physiology', 'Kinesiology', 'Pathology', 'Electrotherapy',
    'Therapeutic Exercise', 'Manual Therapy', 'Neurological Rehabilitation',
    'Musculoskeletal Rehabilitation', 'Pediatric PT', 'Cardiopulmonary PT', 'Clinical Training'
  ],
  'Media and Communication': [
    'Introduction to Media', 'Communication Theory', 'Journalism', 'Radio & TV Production',
    'Digital Media', 'Public Relations', 'Advertising', 'Media Research Methods',
    'Photography & Videography', 'Social Media Management', 'Media Law & Ethics', 'Graduation Project'
  ],
  'Social Sciences and Humanities': [
    'Sociology', 'Psychology', 'Philosophy', 'Political Science', 'History',
    'Arabic Language', 'English Language', 'Research Methods', 'Cultural Studies',
    'Social Work', 'Anthropology', 'Graduation Project'
  ],
  'Textile Science and Engineering': [
    'Textile Physics', 'Fiber Science', 'Yarn Technology', 'Fabric Technology',
    'Textile Chemistry', 'Dyeing & Finishing', 'Textile Testing', 'Fashion Design',
    'Textile Manufacturing', 'Quality Control', 'CAD for Textiles', 'Graduation Project'
  ],
  'Postgraduate Studies': [
    'Advanced Research Methods', 'Academic Writing', 'Thesis Seminar',
    'Specialized Topics', 'Literature Review', 'Data Analysis'
  ]
};

const SKILLS_BY_CATEGORY = {
  'Programming Languages': ['Python', 'JavaScript', 'Java', 'C++', 'C#', 'R', 'MATLAB', 'SQL', 'TypeScript', 'Go', 'PHP', 'Swift', 'Kotlin'],
  'Web Development': ['HTML/CSS', 'React', 'Vue.js', 'Angular', 'Node.js', 'Django', 'Flask', 'REST APIs', 'GraphQL', 'Next.js'],
  'Data Science & AI': ['Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'Data Mining', 'Big Data', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Data Analysis'],
  'Research': ['Academic Writing', 'Literature Review', 'Data Collection', 'Statistical Analysis', 'Research Methodology', 'LaTeX', 'SPSS'],
  'Design': ['UI/UX Design', 'Figma', 'Graphic Design', 'Prototyping', 'User Research'],
  'Soft Skills': ['Leadership', 'Communication', 'Problem Solving', 'Teamwork', 'Time Management', 'Critical Thinking', 'Presentation'],
  'Database': ['MySQL', 'PostgreSQL', 'MongoDB', 'Oracle', 'SQL Server', 'Redis'],
  'DevOps & Cloud': ['Git', 'Docker', 'AWS', 'Azure', 'Linux', 'CI/CD', 'Kubernetes'],
  'Mobile': ['Android Development', 'iOS Development', 'Flutter', 'React Native'],
  'Security': ['Cybersecurity', 'Network Security', 'Penetration Testing', 'Cryptography'],
  'Healthcare & Bio': ['Bioinformatics', 'Medical Imaging', 'Clinical Data', 'Genomics', 'Biostatistics'],
  'Mathematics': ['Statistics', 'Linear Algebra', 'Calculus', 'Probability', 'Numerical Methods', 'Discrete Math']
};

const SEMESTERS = ['Spring 2026', 'Fall 2025', 'Spring 2025', 'Fall 2024'];

// ---- i18n ----
const TRANSLATIONS = {
  en: {
    appName: 'ERTH Matching', home: 'Home', register: 'Register', projects: 'Projects',
    profile: 'My Profile', heatmap: 'Skill Heatmap', admin: 'Admin',
    logout: 'Logout', getStarted: 'Get Started', learnMore: 'Learn More',
    heroTitle: 'Collaborate. Innovate. Succeed.', heroSubtitle: 'The official project matching platform for New Mansoura University. Find the perfect teammates for your academic journey based on shared goals and complementary skills.',
    howItWorks: 'How It Works', step1Title: 'Register Your Profile', step1Desc: 'Add your skills, enrolled courses, and personality.',
    step2Title: 'Post or Browse Projects', step2Desc: 'Share a project idea or find one that matches you.',
    step3Title: 'Get Matched', step3Desc: 'Our algorithm finds the most compatible teammates.',
    features: 'Why ERTH Matching?',
    totalStudents: 'Total Students', totalProjects: 'Total Projects', totalTeams: 'Teams Formed',
    invitationsSent: 'Invitations Sent', activeProjects: 'Active Projects', facultiesActive: 'Faculties Active',
    name: 'Name', faculty: 'Faculty', major: 'Major', year: 'Year', semester: 'Semester', skills: 'Skills', courses: 'Courses',
    title: 'Title', type: 'Type', course: 'Course', team: 'Team', deadline: 'Deadline',
    feat1: 'Skill-Based Matching', feat1Desc: 'Match by technical skills and expertise.',
    feat2: 'Personality Fit', feat2Desc: 'Balance teams with complementary personalities.',
    feat3: 'Course Scoped', feat3Desc: 'Only match within the same course or faculty.',
    feat4: 'Skill Analytics', feat4Desc: 'Visual heatmaps of skills across faculties.',
    totalStudents: 'Students', totalProjects: 'Projects', totalTeams: 'Teams Formed',
    registerTitle: 'Create Your Profile', personalInfo: 'Personal Info', coursesSkills: 'Courses & Skills', personalityStep: 'Personality',
    name: 'Full Name', studentId: 'Student ID', email: 'Email Address',
    faculty: 'Faculty', major: 'Major / Specialization', year: 'Academic Year', semester: 'Current Semester', bio: 'About Me',
    enrolledCourses: 'Enrolled Courses This Semester', addCourse: '+ Add Course', selectCourse: 'Select a course...',
    skills: 'Your Skills', addSkill: 'Add Custom Skill', uploadCV: 'Upload CV for Skill Suggestions',
    personalityTitle: 'Personality Profile',
    pressureQ: 'I work well under pressure', leadershipQ: 'I enjoy leading teams', executionQ: 'I am an executor (I get things done)',
    notAtAll: 'Not at all', veryMuch: 'Very much',
    save: 'Save Profile', next: 'Next', back: 'Back',
    projectsTitle: 'Projects', postProject: '+ Post Project', projectTitle: 'Project Title',
    projectDesc: 'Description', projectType: 'Project Type',
    courseProject: 'Course Project', researchPaper: 'Research Paper', graduationProject: 'Graduation Project',
    requiredSkills: 'Required Skills', maxTeamSize: 'Max Team Size', deadline: 'Deadline',
    courseName: 'Course Name (required for Course/Research)', post: 'Post Project',
    findTeam: 'Find Team', teamFull: 'Team Full', membersCount: 'Members',
    matchTitle: 'Team Matches', matchScore: 'Match Score', skillMatch: 'Skill', personalityMatch: 'Personality',
    invite: 'Invite', invited: 'Invited', pending: 'Pending', accepted: 'Accepted', declined: 'Declined',
    profileTitle: 'My Profile', edit: 'Edit Profile', myProjects: 'My Projects', myInvitations: 'My Invitations',
    accept: 'Accept', decline: 'Decline', alreadyInTeam: 'In Team',
    heatmapTitle: 'Skill Heatmap', selectFaculty: 'Select a Faculty',
    mostCommon: 'Most Common', skillGaps: 'Skill Gaps', noSkillData: 'No skill data for this faculty yet.',
    adminTitle: 'Admin Dashboard', adminSubtitle: 'New Mansoura University · Platform Analytics',
    adminLogin: 'Admin Login', password: 'Password', loginBtn: 'Login',
    totalStats: 'Platform Statistics', skillDist: 'Top Skills', facultyBreakdown: 'Students per Faculty',
    open: 'Open', full: 'Full', closed: 'Closed',
    noStudents: 'No students registered yet.', noProjects: 'No projects posted yet.',
    year1: 'Year 1', year2: 'Year 2', year3: 'Year 3', year4: 'Year 4', year5: 'Year 5',
    searchPlaceholder: 'Search projects...', filterAll: 'All Types',
    successRegistered: 'Profile created successfully!', successProjectPosted: 'Project posted!',
    errorFillRequired: 'Please fill in all required fields.', errorNoSession: 'Please register first.',
    noMatchesFound: 'No eligible students found for this project.',
    inviteSent: 'Invitation sent!', inviteAccepted: 'You joined the team!', inviteDeclined: 'Invitation declined.',
    confirmLogout: 'Log out?', noCoursesAdded: 'Add at least one enrolled course.',
    skillsHint: 'Click skills to select them, or type a custom skill below.',
    cvHint: 'We will suggest skills from your CV text.',
    typeLabel: 'Type', courseLabel: 'Course', deadlineLabel: 'Due', postedBy: 'Posted by',
    viewMatches: 'View Matches', noInvitations: 'No invitations yet.', invitationFrom: 'Invitation from',
    forProject: 'for project', teamMembers: 'Team Members', invitedBy: 'Invited by you',
    loginTitle: 'Welcome Back', loginSubtitle: 'Sign in to your ERTH Matching account',
    loginBtn: 'Sign In', loginById: 'Student ID', loginByEmail: 'Email',
    studentIdPlaceholder: 'Enter your student ID', emailPlaceholder: 'Enter your email',
    loginNotFound: 'Incorrect ID/email or password.',
    loginSuccess: 'Welcome back!', noAccount: "Don't have an account? ", registerHere: 'Register →',
    login: 'Login', distribution: 'Category Distribution',
    password: 'Password', confirmPassword: 'Confirm Password',
    passwordPlaceholder: 'Create a password (min. 6 characters)',
    confirmPasswordPlaceholder: 'Repeat your password',
    errorPasswordShort: 'Password must be at least 6 characters.',
    errorPasswordMismatch: 'Passwords do not match.',
    matchFor: 'Matches for',
    updateProfile: 'Update Profile', profileUpdated: 'Profile updated successfully!',
    errorStudentIdTaken: 'This Student ID is already registered by another account.',
    passwordEditPlaceholder: 'Leave blank to keep current password',
    confirmEditPlaceholder: 'Leave blank to keep current password',
    deleteProject: 'Delete Project', confirmDelete: 'Delete this project and all its invitations?',
    projectDeleted: 'Project deleted.', closeProject: 'Close',
    changePassword: 'Change Password', currentPassword: 'Current Password',
    newPassword: 'New Password', confirmNewPassword: 'Confirm New Password',
    currentPasswordPlaceholder: 'Enter current password',
    newPasswordPlaceholder: 'Enter new password',
    errorCurrentPassword: 'Current password is incorrect.',
    passwordChanged: 'Password changed successfully!',
    viewDetails: 'Details', teamSize: 'Team size',
    toggleTheme: 'Switch Theme',
    developedBy: 'Developed by Erth Company'
  },
  ar: {
    appName: 'ERTH Matching', home: 'الرئيسية', register: 'تسجيل', projects: 'المشاريع',
    profile: 'ملفي', heatmap: 'خريطة المهارات', admin: 'الإدارة',
    logout: 'خروج', getStarted: 'ابدأ الآن', learnMore: 'اعرف أكثر',
    heroTitle: 'تعاون. ابتكر. انجح.', heroSubtitle: 'المنصة الرسمية لتشكيل الفرق في جامعة المنصورة الجديدة. ابحث عن زملائك المثاليين لرحلتك الأكاديمية بناءً على الأهداف المشتركة والمهارات المتكاملة.',
    howItWorks: 'كيف يعمل', step1Title: 'سجّل ملفك', step1Desc: 'أضف مهاراتك ومواد هذا الفصل وأجب على أسئلة الشخصية.',
    step2Title: 'انشر أو تصفّح', step2Desc: 'انشر فكرة مشروعك أو ابحث عن مشروع يناسبك.',
    step3Title: 'احصل على توصيات', step3Desc: 'خوارزميتنا تجد أنسب زملاء الفريق.',
    features: 'لماذا ERTH Matching؟',
    totalStudents: 'إجمالي الطلاب', totalProjects: 'إجمالي المشاريع', totalTeams: 'الفرق المتشكلة',
    invitationsSent: 'دعوات تم إرسالها', activeProjects: 'مشاريع نشطة', facultiesActive: 'كليات مشاركة',
    name: 'الاسم', faculty: 'الكلية', major: 'التخصص', year: 'السنة', semester: 'الفصل', skills: 'المهارات', courses: 'المواد',
    title: 'العنوان', type: 'النوع', course: 'الموارد', team: 'الفريق', deadline: 'الموعد',
    feat1: 'ربط مبني على المهارات', feat1Desc: 'ارتبط بزملائك بناءً على المهارات التقنية والخبرات.',
    feat2: 'توافق الشخصية', feat2Desc: 'فرق متوازنة بشخصيات متكاملة.',
    feat3: 'نطاق المادة', feat3Desc: 'التوصيات ضمن نفس المادة أو الكلية فقط.',
    feat4: 'تحليل المهارات', feat4Desc: 'خرائط حرارية للمهارات في كل كلية.',
    totalStudents: 'طالب', totalProjects: 'مشروع', totalTeams: 'فريق مكوّن',
    registerTitle: 'أنشئ ملفك الشخصي', personalInfo: 'معلومات شخصية', coursesSkills: 'المواد والمهارات', personalityStep: 'الشخصية',
    name: 'الاسم الكامل', studentId: 'الرقم الجامعي', email: 'البريد الإلكتروني',
    faculty: 'الكلية', major: 'التخصص', year: 'السنة الدراسية', semester: 'الفصل الدراسي الحالي', bio: 'نبذة عني',
    enrolledCourses: 'المواد المسجّل بها هذا الفصل', addCourse: '+ إضافة مادة', selectCourse: 'اختر مادة...',
    skills: 'مهاراتك', addSkill: 'إضافة مهارة مخصصة', uploadCV: 'رفع السيرة الذاتية لاقتراح مهارات',
    personalityTitle: 'ملف الشخصية',
    pressureQ: 'أعمل بكفاءة تحت الضغط', leadershipQ: 'أستمتع بقيادة الفرق', executionQ: 'أنا منفّذ (أُنجز الأمور فعلياً)',
    notAtAll: 'لا على الإطلاق', veryMuch: 'بشدة جداً',
    save: 'حفظ الملف', next: 'التالي', back: 'السابق',
    projectsTitle: 'المشاريع', postProject: '+ نشر مشروع', projectTitle: 'عنوان المشروع',
    projectDesc: 'وصف المشروع', projectType: 'نوع المشروع',
    courseProject: 'مشروع مادة', researchPaper: 'بحث علمي', graduationProject: 'مشروع تخرج',
    requiredSkills: 'المهارات المطلوبة', maxTeamSize: 'أقصى حجم للفريق', deadline: 'الموعد النهائي',
    courseName: 'اسم المادة (مطلوب للمشاريع والأبحاث)', post: 'نشر المشروع',
    findTeam: 'ابحث عن فريق', teamFull: 'الفريق ممتلئ', membersCount: 'أعضاء',
    matchTitle: 'توصيات الفريق', matchScore: 'نسبة التوافق', skillMatch: 'مهارات', personalityMatch: 'شخصية',
    invite: 'دعوة', invited: 'تمت الدعوة', pending: 'قيد الانتظار', accepted: 'مقبول', declined: 'مرفوض',
    profileTitle: 'ملفي الشخصي', edit: 'تعديل الملف', myProjects: 'مشاريعي', myInvitations: 'دعواتي',
    accept: 'قبول', decline: 'رفض', alreadyInTeam: 'في فريق',
    heatmapTitle: 'خريطة المهارات الحرارية', selectFaculty: 'اختر الكلية',
    mostCommon: 'الأكثر شيوعاً', skillGaps: 'الفجوات', noSkillData: 'لا توجد بيانات مهارات لهذه الكلية بعد.',
    adminTitle: 'لوحة تحكم الإدارة', adminSubtitle: 'جامعة المنصورة الجديدة · تحليلات المنصة',
    adminLogin: 'دخول المدير', password: 'كلمة المرور', loginBtn: 'دخول',
    totalStats: 'إحصائيات المنصة', skillDist: 'أكثر المهارات', facultyBreakdown: 'الطلاب بالكليات',
    open: 'مفتوح', full: 'ممتلئ', closed: 'مغلق',
    noStudents: 'لا يوجد طلاب مسجّلون بعد.', noProjects: 'لا توجد مشاريع منشورة بعد.',
    year1: 'السنة الأولى', year2: 'السنة الثانية', year3: 'السنة الثالثة', year4: 'السنة الرابعة', year5: 'السنة الخامسة',
    searchPlaceholder: 'ابحث عن مشاريع...', filterAll: 'كل الأنواع',
    successRegistered: 'تم إنشاء الملف بنجاح!', successProjectPosted: 'تم نشر المشروع!',
    errorFillRequired: 'يرجى ملء جميع الحقول المطلوبة.', errorNoSession: 'يرجى التسجيل أولاً.',
    noMatchesFound: 'لا يوجد طلاب مؤهلون لهذا المشروع.',
    inviteSent: 'تم إرسال الدعوة!', inviteAccepted: 'انضممت للفريق!', inviteDeclined: 'تم رفض الدعوة.',
    confirmLogout: 'تسجيل الخروج؟', noCoursesAdded: 'أضف مادة واحدة على الأقل.',
    skillsHint: 'انقر على المهارات لتحديدها، أو اكتب مهارة مخصصة أدناه.',
    cvHint: 'سنقترح مهارات من محتوى سيرتك الذاتية.',
    typeLabel: 'النوع', courseLabel: 'المادة', deadlineLabel: 'الموعد', postedBy: 'بواسطة',
    viewMatches: 'عرض التوصيات', noInvitations: 'لا توجد دعوات بعد.', invitationFrom: 'دعوة من',
    forProject: 'للمشروع', teamMembers: 'أعضاء الفريق', invitedBy: 'دعوتك',
    loginTitle: 'مرحباً بعودتك', loginSubtitle: 'سجّل دخولك إلى حساب ERTH Matching الخاص بك',
    loginBtn: 'دخول', loginById: 'الرقم الجامعي', loginByEmail: 'البريد الإلكتروني',
    studentIdPlaceholder: 'أدخل رقمك الجامعي', emailPlaceholder: 'أدخل بريدك الإلكتروني',
    loginNotFound: 'الرقم/البريد أو كلمة المرور غير صحيحة.',
    loginSuccess: 'مرحباً بعودتك!', noAccount: 'ليس لديك حساب؟ ', registerHere: 'سجّل الآن ←',
    login: 'دخول', distribution: 'توزيع الفئات',
    password: 'كلمة المرور', confirmPassword: 'تأكيد كلمة المرور',
    passwordPlaceholder: 'أنشئ كلمة مرور (6 أحرف على الأقل)',
    confirmPasswordPlaceholder: 'أعد إدخال كلمة المرور',
    errorPasswordShort: 'كلمة المرور يجب أن تتكون من 6 أحرف على الأقل.',
    errorPasswordMismatch: 'كلمتا المرور غير متطابقتين.',
    matchFor: 'التوصيات لـ',
    updateProfile: 'تحديث الملف', profileUpdated: 'تم تحديث ملفك بنجاح!',
    errorStudentIdTaken: 'هذا الرقم الجامعي مسجّل مسبقاً لحساب آخر.',
    passwordEditPlaceholder: 'اتركه فارغاً للابقاء على كلمة المرور الحالية',
    confirmEditPlaceholder: 'اتركه فارغاً للابقاء على كلمة المرور الحالية',
    deleteProject: 'حذف المشروع', confirmDelete: 'حذف هذا المشروع وجميع دعواته؟',
    projectDeleted: 'تم حذف المشروع.', closeProject: 'إغلاق',
    changePassword: 'تغيير كلمة المرور', currentPassword: 'كلمة المرور الحالية',
    newPassword: 'كلمة المرور الجديدة', confirmNewPassword: 'تأكيد كلمة المرور الجديدة',
    currentPasswordPlaceholder: 'أدخل كلمة المرور الحالية',
    newPasswordPlaceholder: 'أدخل كلمة مرور جديدة',
    errorCurrentPassword: 'كلمة المرور الحالية غير صحيحة.',
    passwordChanged: 'تم تغيير كلمة المرور بنجاح!',
    viewDetails: 'التفاصيل', teamSize: 'حجم الفريق',
    toggleTheme: 'تغيير المظهر',
    developedBy: 'تنفيذ شركة إرث'
  }
};

let currentLang = localStorage.getItem('erth_lang') || 'en';
function t(key) { return TRANSLATIONS[currentLang][key] || key; }

function applyTranslations() {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = t(key);
    else el.textContent = t(key);
  });
}

// ---- Theme Logic ----
function initTheme() {
  const theme = localStorage.getItem('erth_theme') || 'light';
  document.documentElement.setAttribute('data-theme', theme);
}

function toggleTheme() {
  const cur = document.documentElement.getAttribute('data-theme') || 'light';
  const nw = cur === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', nw);
  localStorage.setItem('erth_theme', nw);
  renderNav();
}

// ---- Access Guard ----
function checkAccess() {
  const path = window.location.pathname;
  // Allow landing, login, register
  if (path.includes('index.html') || path.endsWith('/') || path.endsWith('\\') || path.includes('login.html') || path.includes('register.html') || path.includes('admin.html')) return;
  if (!getCurrentStudent()) {
    window.location.href = 'index.html';
  }
}

// Initialize on load
(function () {
  initTheme();
  checkAccess();
})();

function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'ar' : 'en';
  localStorage.setItem('erth_lang', currentLang);
  location.reload();
}

// ---- Storage ----
const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);
const getStudents = () => JSON.parse(localStorage.getItem('erth_students') || '[]');
const saveStudents = s => localStorage.setItem('erth_students', JSON.stringify(s));
const getStudentById = id => getStudents().find(s => s.id === id);
const getProjects = () => JSON.parse(localStorage.getItem('erth_projects') || '[]');
const saveProjects = p => localStorage.setItem('erth_projects', JSON.stringify(p));
const getProjectById = id => getProjects().find(p => p.id === id);
const getInvitations = () => JSON.parse(localStorage.getItem('erth_invitations') || '[]');
const saveInvitations = i => localStorage.setItem('erth_invitations', JSON.stringify(i));
const getCurrentStudentId = () => localStorage.getItem('erth_current_student');
const getCurrentStudent = () => { const id = getCurrentStudentId(); return id ? getStudentById(id) : null; };
const setCurrentStudent = id => localStorage.setItem('erth_current_student', id);
const logoutStudent = () => { localStorage.removeItem('erth_current_student'); window.location.href = 'index.html'; };

function saveStudent(student) {
  const list = getStudents();
  const idx = list.findIndex(s => s.id === student.id);
  if (idx >= 0) list[idx] = student; else list.push(student);
  saveStudents(list);
}

function saveProject(project) {
  const list = getProjects();
  const idx = list.findIndex(p => p.id === project.id);
  if (idx >= 0) list[idx] = project; else list.push(project);
  saveProjects(list);
}

function deleteProject(projectId) {
  saveProjects(getProjects().filter(p => p.id !== projectId));
  saveInvitations(getInvitations().filter(i => i.projectId !== projectId));
}

function saveInvitation(inv) {
  const list = getInvitations();
  const idx = list.findIndex(i => i.id === inv.id);
  if (idx >= 0) list[idx] = inv; else list.push(inv);
  saveInvitations(list);
}

// ---- Matching Algorithm ----
function matchStudents(project) {
  const students = getStudents();
  const invitations = getInvitations();
  const poster = getStudentById(project.posterId);
  if (!poster) return [];
  const acceptedIds = invitations.filter(i => i.projectId === project.id && i.status === 'accepted').map(i => i.toStudentId);
  const pendingIds = invitations.filter(i => i.projectId === project.id && i.fromStudentId === project.posterId).map(i => i.toStudentId);

  const eligible = students.filter(s => {
    if (s.id === project.posterId) return false;
    if (acceptedIds.includes(s.id)) return false;
    if (project.type === 'graduation_project') return s.faculty === project.faculty;
    return (s.enrolledCourses || []).includes(project.course);
  });

  return eligible.map(s => {
    const skillScore = calcSkillScore(s, project);
    const personalityScore = calcPersonalityScore(s, poster);
    const total = Math.round((skillScore * 0.7 + personalityScore * 0.3) * 100);
    const invStatus = invitations.find(i => i.projectId === project.id && i.toStudentId === s.id);
    return { student: s, total, skillScore: Math.round(skillScore * 100), personalityScore: Math.round(personalityScore * 100), invStatus: invStatus ? invStatus.status : null };
  }).sort((a, b) => b.total - a.total);
}

function calcSkillScore(student, project) {
  const required = project.requiredSkills || [];
  if (!required.length) return 0;
  const sSkills = (student.skills || []).map(x => x.toLowerCase());
  return required.filter(r => sSkills.includes(r.toLowerCase())).length / required.length;
}

function calcPersonalityScore(student, poster) {
  const dims = ['pressure', 'leadership', 'execution'];
  const sp = student.personality || {}; const pp = poster.personality || {};
  let score = 0;
  dims.forEach(d => { score += Math.abs((sp[d] || 5) - (pp[d] || 5)) / 10; });
  return score / dims.length;
}

// ---- CV Skill Extraction ----
const CV_KEYWORDS = {
  python: 'Python', javascript: 'JavaScript', java: 'Java', 'c++': 'C++', react: 'React',
  'machine learning': 'Machine Learning', 'deep learning': 'Deep Learning', sql: 'SQL',
  html: 'HTML/CSS', css: 'HTML/CSS', nodejs: 'Node.js', pytorch: 'PyTorch',
  tensorflow: 'TensorFlow', nlp: 'NLP', 'data analysis': 'Data Analysis',
  figma: 'Figma', flutter: 'Flutter', android: 'Android Development', ios: 'iOS Development',
  cybersecurity: 'Cybersecurity', docker: 'Docker', aws: 'AWS', git: 'Git', linux: 'Linux',
  bioinformatics: 'Bioinformatics', genomics: 'Genomics', 'computer vision': 'Computer Vision',
  statistics: 'Statistics', matlab: 'MATLAB', laravel: 'PHP', kotlin: 'Kotlin', swift: 'Swift',
};

function extractSkillsFromCV(text) {
  const lower = text.toLowerCase();
  const found = [];
  Object.entries(CV_KEYWORDS).forEach(([k, v]) => { if (lower.includes(k) && !found.includes(v)) found.push(v); });
  return found;
}

// ---- Platform Stats ----
function getPlatformStats() {
  const invs = getInvitations();
  return {
    students: getStudents().length,
    projects: getProjects().length,
    teams: invs.filter(i => i.status === 'accepted').length
  };
}

// ---- Skill Heatmap ----
function getSkillHeatmapData(faculty) {
  const counts = {};
  getStudents().filter(s => s.faculty === faculty).forEach(s => {
    (s.skills || []).forEach(sk => { counts[sk] = (counts[sk] || 0) + 1; });
  });
  return Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([skill, count]) => ({ skill, count }));
}

// ---- Nav ----
function renderNav() {
  const el = document.getElementById('main-nav');
  if (!el) return;
  const student = getCurrentStudent();
  const pending = student ? getInvitations().filter(i => i.toStudentId === student.id && i.status === 'pending').length : 0;
  const isActive = href => window.location.pathname.includes(href) ? 'active' : '';
  el.innerHTML = `
    <div class="nav-brand">
      <img src="Logo.png" alt="ERTH" class="nav-logo" onerror="this.style.display='none'">
      <span class="brand-name">ERTH <span class="brand-accent">Matching</span></span>
    </div>
    <button class="nav-hamburger" onclick="document.querySelector('.nav-links').classList.toggle('open')">☰</button>
    <div class="nav-links">
      <a href="index.html" class="nav-link ${isActive('index.html')}" data-i18n="home"></a>
      <a href="projects.html" class="nav-link ${isActive('projects.html')}" data-i18n="projects"></a>
      <a href="heatmap.html" class="nav-link ${isActive('heatmap.html')}" data-i18n="heatmap"></a>
      <a href="admin.html" class="nav-link ${isActive('admin.html')}" data-i18n="admin"></a>
      <button class="nav-link" onclick="toggleTheme()" title="${t('toggleTheme')}">
        ${(document.documentElement.getAttribute('data-theme') || 'light') === 'light' ? '🌙' : '☀️'}
      </button>
      ${student ? `
        <a href="profile.html" class="nav-link ${isActive('profile.html')}">
          <span data-i18n="profile"></span>${pending > 0 ? `<span class="nav-badge">${pending}</span>` : ''}
        </a>
        <button class="btn-lang" onclick="toggleLanguage()">${currentLang === 'en' ? 'ع' : 'EN'}</button>
        <button class="btn-logout" onclick="logoutStudent()" data-i18n="logout"></button>
      ` : `
        <a href="login.html" class="nav-link" data-i18n="login"></a>
        <a href="register.html" class="btn-register" data-i18n="register"></a>
        <button class="btn-lang" onclick="toggleLanguage()">${currentLang === 'en' ? 'ع' : 'EN'}</button>
      `}
    </div>`;
  applyTranslations();
}

// ---- Toast ----
function showToast(msg, type = 'success') {
  let c = document.getElementById('toast-container');
  if (!c) { c = document.createElement('div'); c.id = 'toast-container'; document.body.appendChild(c); }
  const t = document.createElement('div');
  t.className = `toast toast-${type}`; t.textContent = msg; c.appendChild(t);
  setTimeout(() => t.classList.add('visible'), 10);
  setTimeout(() => { t.classList.remove('visible'); setTimeout(() => t.remove(), 300); }, 3200);
}

// ---- Score Ring SVG ----
function scoreRingSVG(score, color = '#6c63ff') {
  const r = 28, circ = 2 * Math.PI * r, dash = (score / 100) * circ;
  return `<svg width="68" height="68" viewBox="0 0 68 68">
    <circle cx="34" cy="34" r="${r}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="6"/>
    <circle cx="34" cy="34" r="${r}" fill="none" stroke="${color}" stroke-width="6"
      stroke-dasharray="${dash} ${circ}" stroke-linecap="round" transform="rotate(-90 34 34)"/>
    <text x="34" y="39" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">${score}%</text>
  </svg>`;
}

function renderFooter() {
  if (document.querySelector('.site-footer')) return;
  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="footer-logo">
      <img src="Logo.png" alt="Logo" onerror="this.onerror=null; this.src='https://img.icons8.com/isometric-line/100/6c63ff/connection-status.png';">
      <span>ERTH Matching</span>
    </div>
    <p>© 2026 New Mansoura University · Intelligence in Collaboration</p>
    <p style="margin-top:8px;font-size:0.8rem;opacity:0.8" data-i18n="developedBy"></p>
  `;
  const page = document.querySelector('.page');
  if (page) page.appendChild(footer);
  else document.body.appendChild(footer);
  applyTranslations();
}

document.addEventListener('DOMContentLoaded', () => {
  renderNav();
  renderFooter();
});
