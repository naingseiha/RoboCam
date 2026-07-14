export interface GuidelineChapter {
  id: string;
  titleKm: string;
  titleEn: string;
  contentKm: string[];
  schematicPinout?: { pin: string; component: string; note: string }[];
  checklist?: string[];
}

export interface GuidelineBook {
  id: string;
  topic: "starter" | "arduino" | "kinematics" | "humanoid";
  titleKm: string;
  titleEn: string;
  author: string;
  pages: number;
  levelBadge: string;
  summaryKm: string;
  badgeColor: string;
  chapters: GuidelineChapter[];
}

export const GUIDELINES_DATA: GuidelineBook[] = [
  {
    id: "guide-starter-kit",
    topic: "starter",
    titleKm: "សៀវភៅណែនាំឧបករណ៍ RoboCam Starter Kit Level 1",
    titleEn: "RoboCam Starter Kit Level 1 Manual (Khmer/English)",
    author: "ក្រុមស្រាវជ្រាវ RoboCam Education Team",
    pages: 42,
    levelBadge: "បឋមសិក្សា • Starter Kit",
    summaryKm: "សៀវភៅណែនាំជាពីរភាសាសម្រាប់សិស្សបឋមសិក្សា និងមាតាបិតា។ ពន្យល់ក្បោះក្បាយពីគ្រឿងបន្លាស់នីមួយៗក្នុងប្រអប់ Starter Kit និងរបៀបតភ្ជាប់សៀគ្វីដំបូងដោយសុវត្ថិភាព។",
    badgeColor: "from-cyan-500 to-blue-600",
    chapters: [
      {
        id: "ch-1",
        titleKm: "ជំពូក ១៖ បញ្ជីត្រួតពិនិត្យគ្រឿងបន្លាស់ក្នុងប្រអប់ (Hardware Checklist)",
        titleEn: "Unboxing & Component Checklist",
        contentKm: [
          "សូមស្វាគមន៍មកកាន់ប្រអប់ពិសោធន៍ RoboCam Starter Kit! មុននឹងចាប់ផ្តើមការតភ្ជាប់ សូមពិនិត្យមើលគ្រឿងបន្លាស់ទាំងអស់ខាងក្រោមថាតើមានគ្រប់ចំនួន ឬទេ៖",
          "១. ខួរក្បាលបញ្ជា Arduino UNO R3 ចំនួន ១ គ្រឿង (ភ្ជាប់ជាមួយខ្សែ USB)",
          "២. បន្ទះតភ្ជាប់ Breadboard 400 Pins ចំនួន ១ បន្ទះ",
          "៣. សេនស័រចាប់ចម្ងាយ Ultrasonic Sensor HC-SR04 ចំនួន ១ គ្រាប់",
          "៤. ម៉ូទ័រ Servo SG90 Steering Motor ចំនួន ១ គ្រាប់",
          "៥. អំពូល RGB LED និងរេស៊ីស្តង់ (Resistors 220 Ohm) ចំនួន ៥ ឈុត",
          "៦. ខ្សែ Jumper Wires (Male-to-Male, Male-to-Female) ចំនួន ២០ ខ្សែ"
        ],
        checklist: [
          "ខួរក្បាល Arduino UNO R3 + ខ្សែ USB Cable",
          "បន្ទះ Breadboard 400 Pins",
          "Ultrasonic Distance Sensor HC-SR04",
          "Servo Motor SG90 Steering Arm",
          "អំពូល RGB LED + Resistors 220 Ohm (5 គ្រាប់)",
          "ខ្សែ Jumper Wires (20 ខ្សែ)"
        ]
      },
      {
        id: "ch-2",
        titleKm: "ជំពូក ២៖ ប្លង់តភ្ជាប់ជើងសៀគ្វី (Circuit Wiring Diagram)",
        titleEn: "Wiring Pinout Table & Connections",
        contentKm: [
          "ការតភ្ជាប់ជើង (Pins) ត្រូវធ្វើឡើងដោយប្រុងប្រយ័ត្ន។ សូមកុំទាន់ដោតខ្សែ USB ចូលកុំព្យូទ័ររហូតដល់អ្នកតភ្ជាប់ខ្សែសៀគ្វីរួចរាល់ 100%។",
          "ខាងក្រោមនេះជាតារាង Pinout ច្បាស់លាស់សម្រាប់តភ្ជាប់ Ultrasonic Sensor និង Servo Motor ទៅកាន់ខួរក្បាល Arduino UNO R3៖"
        ],
        schematicPinout: [
          { pin: "Arduino 5V", component: "Breadboard Power Rail (+)", note: "ផ្តល់ថាមពល 5 Volts ដល់ Sensor និង Servo" },
          { pin: "Arduino GND", component: "Breadboard Ground Rail (-)", note: "ខ្សែដី Ground ร่วม (Common Ground)" },
          { pin: "Pin 12 (Digital)", component: "HC-SR04 (Trig Pin)", note: "បញ្ជូនរលកសំឡេង Ultrasonic ចេញ" },
          { pin: "Pin 13 (Digital)", component: "HC-SR04 (Echo Pin)", note: "ទទួលរលកសំឡេងត្រឡប់មកវិញគណនាចម្ងាយ" },
          { pin: "Pin 9 (PWM Digital)", component: "Servo SG90 (Yellow/Orange Wire)", note: "បញ្ជូនសញ្ញា PWM បង្វិលមុំ 0° ដល់ 180°" },
          { pin: "Pin 10 (Digital)", component: "RGB LED (Red Anode via 220Ω)", note: "បញ្ជាភ្លើងពណ៌ក្រហមនៅពេលមានឧបសគ្គជិត" }
        ]
      }
    ]
  },
  {
    id: "guide-arduino-sensors",
    topic: "arduino",
    titleKm: "សៀវភៅណែនាំកូដ C++ & ការអាន Sensor អគ្គិសនី",
    titleEn: "Arduino C++ & Sensor Calibration Guide",
    author: "វិស្វករ សុវណ្ណារី (Electronic Lead)",
    pages: 84,
    levelBadge: "មធ្យមសិក្សា • C++ Programming",
    summaryKm: "ឯកសារបច្ចេកទេសសម្រាប់សិស្សថ្នាក់មធ្យមសិក្សា។ រៀនគណនាតម្លៃ Voltage Divider, Analog vs Digital Inputs, និងការសរសេរអនុគមន៍បន្សាប Noise ពី Sensor។",
    badgeColor: "from-blue-600 via-indigo-600 to-purple-600",
    chapters: [
      {
        id: "ch-1-ard",
        titleKm: "ជំពូក ១៖ ការប្លែងសញ្ញា Analog ទៅ Digital (10-bit ADC)",
        titleEn: "Analog to Digital Conversion (ADC 0-1023)",
        contentKm: [
          "ខួរក្បាល Arduino UNO មានជើង Analog Input ពី A0 ដល់ A5 ដែលអាចប្លែងតង់ស្យុង 0V ទៅ 5V ឱ្យទៅជាលេខឌីជីថលពី 0 ដល់ 1023 (10-bit resolution)។",
          "រូបមន្តប្លែងតង់ស្យុងពិតប្រាកដ៖ Voltage = (analogRead(A0) * 5.0) / 1023.0;",
          "ការយល់ដឹងពីចំណុចនេះ ជួយឱ្យសិស្សានុសិស្សអាចបង្កើត Sensor សំណើមដី ឬវាស់សីតុណ្ហភាពបានយ៉ាងសុក្រឹត។"
        ]
      }
    ]
  },
  {
    id: "guide-humanoid-kinematics",
    topic: "humanoid",
    titleKm: "ឯកសារស្រាវជ្រាវប្លង់មនុស្សយន្ត Humanoid v1.0",
    titleEn: "Humanoid Robotics R&D Blueprint & Kinematics",
    author: "បណ្ឌិត សីហា & RoboCam R&D Team",
    pages: 156,
    levelBadge: "Advanced R&D • Humanoid Whitepaper",
    summaryKm: "ប្លង់ស្រាវជ្រាវកម្រិតខ្ពស់សម្រាប់អនាគតមនុស្សយន្តកម្ពុជា។ ផ្តោតលើមេកានិចជើងដើរ Bipedal Locomotion, Zero-Moment Point (ZMP) calculation, និង High-torque BLDC Actuator Control។",
    badgeColor: "from-purple-600 via-pink-600 to-red-500",
    chapters: [
      {
        id: "ch-1-hum",
        titleKm: "ជំពូក ១៖ គោលការណ៍លំនឹង Dynamic Balance & ZMP",
        titleEn: "Zero-Moment Point Stability Theory",
        contentKm: [
          "ការបង្កើតមនុស្សយន្តឱ្យដើរពីរជើងដោយមិនដួល គឺជាបញ្ហាប្រឈមធំបំផុតក្នុងវិស្វកម្មមនុស្សយន្តទំនើប (Bipedal Dynamic Balance)។",
          "យើងប្រើប្រាស់គោលការណ៍ Zero-Moment Point (ZMP) និង Center of Mass (CoM) trajectory optimization ដើម្បីបញ្ជាសន្លាក់ជើងទាំង 6 (Hip, Knee, Ankle) ក្នុងល្បឿន 1kHz loop speed។",
          "ប្រព័ន្ធ IMU 9-DOF ត្រូវបានប្រើដើម្បីចាប់យកមុំលំអៀង និងបញ្ជាកែសម្រួលកម្លាំងកាច់របស់ Actuator ក្នុងរយៈពេលក្រោម 2 មីលីវិនាទី។"
        ]
      }
    ]
  }
];
