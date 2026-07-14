export interface Lesson {
  id: string;
  titleKm: string;
  titleEn: string;
  duration: string;
  completed?: boolean;
  videoUrl: string;
  summaryKm: string;
  codeSnippet?: string;
}

export interface Course {
  id: string;
  level: "elementary" | "middle" | "high" | "advanced";
  levelBadge: string;
  titleKm: string;
  titleEn: string;
  instructor: string;
  duration: string;
  lessonsCount: number;
  rating: number;
  studentsCount: number;
  descriptionKm: string;
  thumbnailColor: string;
  lessons: Lesson[];
}

export const COURSES_DATA: Course[] = [
  {
    id: "elem-101",
    level: "elementary",
    levelBadge: "បឋមសិក្សា • Level 1",
    titleKm: "មូលដ្ឋានគ្រឹះអគ្គិសនី & ការតភ្ជាប់ប្លុក (Kids Robotics 101)",
    titleEn: "Basic Circuits & Visual Block Coding for Kids",
    instructor: "លោកគ្រូ វ៉ាន់ ដា (RoboCam STEM Lead)",
    duration: "៤ សប្តាហ៍ (៨ មេរៀន)",
    lessonsCount: 8,
    rating: 4.9,
    studentsCount: 1840,
    descriptionKm: "វគ្គសិក្សាដំបូងបំផុតសម្រាប់កុមារចាប់ពីអាយុ ៧ ដល់ ១២ ឆ្នាំ។ សិស្សានុសិស្សនឹងរៀនស្គាល់ពីថ្ម, ម៉ូទ័រ, អំពូល LED និងការប្រើប្រាស់ App RoboCam Simulator ដើម្បីសរសេរកូដបញ្ជាដោយមិនបាច់វាយអក្សរ។",
    thumbnailColor: "from-cyan-500 via-blue-600 to-purple-600",
    lessons: [
      {
        id: "l-101-1",
        titleKm: "មេរៀនទី ១៖ ស្វាគមន៍មកកាន់ពិភពមនុស្សយន្ត RoboCam",
        titleEn: "Welcome to RoboCam Robotics World",
        duration: "15:20",
        videoUrl: "https://example.com/video-1",
        summaryKm: "នៅក្នុងមេរៀននេះ លោកគ្រូនឹងបង្ហាញពីប្រវត្តិ និងអត្ថប្រយោជន៍នៃបច្ចេកវិទ្យាមនុស្សយន្តក្នុងជីវិតប្រចាំថ្ងៃរបស់ប្រជាជនកម្ពុជា។",
      },
      {
        id: "l-101-2",
        titleKm: "មេរៀនទី ២៖ របៀបតភ្ជាប់អំពូល LED និងសំឡេង Buzzer",
        titleEn: "Wiring LED and Buzzer Sounds",
        duration: "22:15",
        videoUrl: "https://example.com/video-2",
        summaryKm: "រៀនពីប៉ូលបូក (+) និងដក (-) នៃអំពូល LED និងការប្រើប្រាស់រេស៊ីស្តង់ (Resistor) ដើម្បីការពារកុំឱ្យអំពូលឆេះ។",
        codeSnippet: "// Visual Block equivalent in Arduino C++\nint ledPin = 10;\nvoid setup() {\n  pinMode(ledPin, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(ledPin, HIGH);\n  delay(1000);\n  digitalWrite(ledPin, LOW);\n  delay(1000);\n}"
      },
      {
        id: "l-101-3",
        titleKm: "មេរៀនទី ៣៖ ការប្រើប្រាស់ Sensor ចាប់ចម្ងាយ (Ultrasonic)",
        titleEn: "Using Ultrasonic Distance Sensor",
        duration: "28:00",
        videoUrl: "https://example.com/video-3",
        summaryKm: "ស្វែងយល់ពីរបៀបដែលប្រចៀវ និងត្រីដួលហ្វីនប្រើរលកសំឡេងដើម្បីចាប់ចម្ងាយ និងការអនុវត្តលើ Sensor HC-SR04។",
      }
    ]
  },
  {
    id: "mid-201",
    level: "middle",
    levelBadge: "មធ្យមសិក្សា • Level 2",
    titleKm: "Arduino UNO & ការបង្កើតប្រព័ន្ធស្វ័យប្រវត្តិកម្មផ្ទះឆ្លាតវៃ",
    titleEn: "Arduino UNO & Smart Home IoT Automation",
    instructor: "អ្នកគ្រូ សុវណ្ណារី (Electronic Engineer)",
    duration: "៦ សប្តាហ៍ (១២ មេរៀន)",
    lessonsCount: 12,
    rating: 4.8,
    studentsCount: 1420,
    descriptionKm: "វគ្គសិក្សាសម្រាប់សិស្សអនុវិទ្យាល័យ (ថ្នាក់ទី ៧ ដល់ ទី ៩)។ រៀនសរសេរកូដ C++ លើ Arduino, ភ្ជាប់ Sensor សំណើមដី, សីតុណ្ហភាព, និងប្លែងសោរទ្វារស្វ័យប្រវត្តិ។",
    thumbnailColor: "from-blue-600 via-indigo-600 to-purple-600",
    lessons: [
      {
        id: "l-201-1",
        titleKm: "មេរៀនទី ១៖ ការរៀបចំ Arduino IDE និង Structure ភាសា C++",
        titleEn: "Arduino IDE Setup & C++ Syntax",
        duration: "30:45",
        videoUrl: "https://example.com/video-4",
        summaryKm: "ពន្យល់អំពីអនុគមន៍ void setup() និង void loop(), អញ្ញាត (Variables int, float), និងលក្ខខណ្ឌ if/else។",
        codeSnippet: "int sensorPin = A0;\nint threshold = 400;\nvoid setup() {\n  Serial.begin(9600);\n  pinMode(13, OUTPUT);\n}\nvoid loop() {\n  int val = analogRead(sensorPin);\n  if (val < threshold) digitalWrite(13, HIGH);\n  else digitalWrite(13, LOW);\n}"
      },
      {
        id: "l-201-2",
        titleKm: "មេរៀនទី ២៖ រថយន្តចៀសវាងឧបសគ្គស្វ័យប្រវត្តិ (Obstacle Bot)",
        titleEn: "Obstacle Avoidance Motor Shield Programming",
        duration: "35:10",
        videoUrl: "https://example.com/video-5",
        summaryKm: "ការបញ្ជាម៉ូទ័រ DC តាមរយៈ L298N Motor Driver និងការបង្វិល Servo ស្វែងរកផ្លូវដើរ។",
      }
    ]
  },
  {
    id: "high-301",
    level: "high",
    levelBadge: "វិទ្យាល័យ • Level 3",
    titleKm: "វិស្វកម្មមេកានិចដៃមនុស្សយន្ត & Python Computer Vision",
    titleEn: "Robotic Arm 6-DOF & OpenCV AI Vision",
    instructor: "បណ្ឌិត សីហា (RoboCam Founder & AI Lead)",
    duration: "៨ សប្តាហ៍ (១៦ មេរៀន)",
    lessonsCount: 16,
    rating: 5.0,
    studentsCount: 980,
    descriptionKm: "សម្រាប់សិស្សវិទ្យាល័យដែលមានបំណងប្រកួត Robocon ឬសិក្សាមហាវិទ្យាល័យ។ រៀនគណនាមុំ Kinematics, កាមេរ៉ាចាប់ពណ៌ និងមុខមនុស្សដោយ Python OpenCV។",
    thumbnailColor: "from-purple-600 via-pink-600 to-red-500",
    lessons: [
      {
        id: "l-301-1",
        titleKm: "មេរៀនទី ១៖ Forward & Inverse Kinematics សម្រាប់ដៃរ៉ូបូ",
        titleEn: "Kinematics & Denavit-Hartenberg Parameters",
        duration: "42:00",
        videoUrl: "https://example.com/video-6",
        summaryKm: "រូបមន្តគណិតវិទ្យា និងត្រីកោណមាត្រក្នុងការកំណត់ទីតាំងចុងដៃមនុស្សយន្ត (End-effector position in 3D space)។",
      }
    ]
  },
  {
    id: "adv-401",
    level: "advanced",
    levelBadge: "R&D Lab • Advanced",
    titleKm: "ការរចនា និងសាងសង់ Humanoid Robot (Bipedal Locomotion)",
    titleEn: "Humanoid R&D: Zero-Moment Point & AI Balance",
    instructor: "ក្រុមស្រាវជ្រាវ RoboCam Core Team",
    duration: "១២ សប្តាហ៍ (Masterclass)",
    lessonsCount: 20,
    rating: 5.0,
    studentsCount: 450,
    descriptionKm: "វគ្គសិក្សាកម្រិតខ្ពស់សម្រាប់និស្សិត និងវិស្វករ។ ផ្តោតលើការគ្រប់គ្រងលំនឹងរ៉ូបូដើរពីរជើង (ZMP Balance), Dynamic Actuators និង Neuromorphic AI Chip integration។",
    thumbnailColor: "from-emerald-400 via-cyan-500 to-blue-600",
    lessons: [
      {
        id: "l-401-1",
        titleKm: "មេរៀនទី ១៖ ស្ថាបត្យកម្ម Humanoid Frame & High-Torque Motors",
        titleEn: "Humanoid Actuator Housing & Carbon Fiber Chassis",
        duration: "55:00",
        videoUrl: "https://example.com/video-7",
        summaryKm: "ការជ្រើសរើស Brushless DC (BLDC) Motors ជាមួយ Harmonic Drive Gearbox សម្រាប់សន្លាក់ជើង និងចង្កេះមនុស្សយន្ត។",
      }
    ]
  }
];
