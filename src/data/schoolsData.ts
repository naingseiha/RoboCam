export interface PartnerSchool {
  id: string;
  nameKm: string;
  nameEn: string;
  province: "phnom-penh" | "siem-reap" | "battambang" | "kandal" | "kampong-cham";
  provinceLabel: string;
  type: "high-school" | "university" | "middle-school" | "elementary";
  labStatus: "STEM LAB PARTNER" | "HUMANOID R&D LAB" | "ROBOTICS CLUB";
  activeStudents: number;
  contactPerson: string;
  email: string;
  joinedYear: string;
  descriptionKm: string;
}

export const SCHOOLS_DATA: PartnerSchool[] = [
  {
    id: "sch-ngs-sisowath",
    nameKm: "វិទ្យាល័យព្រះស៊ីសុវត្ថិ (សាលារៀនជំនាន់ថ្មី NGS)",
    nameEn: "Preah Sisowath High School (New Generation School)",
    province: "phnom-penh",
    provinceLabel: "រាជធានីភ្នំពេញ",
    type: "high-school",
    labStatus: "STEM LAB PARTNER",
    activeStudents: 650,
    contactPerson: "លោកគ្រូ សុខ ផល្លា (ប្រធានក្លឹប STEM)",
    email: "ngs.robotics@sisowath.edu.kh",
    joinedYear: "២០២៤",
    descriptionKm: "សាលារៀនជំនាន់ថ្មីដែលមានបន្ទប់ពិសោធន៍ STEM ទំនើប។ សិស្សានុសិស្សថ្នាក់ទី ៧ ដល់ ១២ បានបង្កើតគម្រោង Smart IoT Farm និងចូលរួមប្រកួត Robotics ថ្នាក់ជាតិ។"
  },
  {
    id: "sch-rupp-fe",
    nameKm: "សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ (មហាវិទ្យាល័យវិស្វកម្ម FE)",
    nameEn: "Royal University of Phnom Penh (Faculty of Engineering)",
    province: "phnom-penh",
    provinceLabel: "រាជធានីភ្នំពេញ",
    type: "university",
    labStatus: "HUMANOID R&D LAB",
    activeStudents: 320,
    contactPerson: "បណ្ឌិត ច័ន្ទ ឫទ្ធិ (Research Professor)",
    email: "fe.robotics@rupp.edu.kh",
    joinedYear: "២០២៣",
    descriptionKm: "កន្លែងស្រាវជ្រាវកម្រិតខ្ពស់សម្រាប់គម្រោង Humanoid Robot, Computer Vision, និង Embedded AI chips សហការជាមួយក្រុម RoboCam Core Team។"
  },
  {
    id: "sch-10-makara-sr",
    nameKm: "វិទ្យាល័យ ១០ មករា ១៩៧៩",
    nameEn: "10 Makara 1979 High School Siem Reap",
    province: "siem-reap",
    provinceLabel: "ខេត្តសៀមរាប",
    type: "high-school",
    labStatus: "ROBOTICS CLUB",
    activeStudents: 420,
    contactPerson: "អ្នកគ្រូ ចាន់ សុជាតា (គ្រូរូបវិទ្យា)",
    email: "stem.siemreap@gmail.com",
    joinedYear: "២០២៤",
    descriptionKm: "ក្លឹបមនុស្សយន្តប្រចាំខេត្តសៀមរាប។ សិស្សានុសិស្សផ្តោតលើគម្រោងរថយន្តរ៉ូបូចៀសវាងឧបសគ្គ និងការប្រើប្រាស់ RoboCam Web Simulator សម្រាប់ការរៀនសូត្រ។"
  },
  {
    id: "sch-monivong-btb",
    nameKm: "វិទ្យាល័យព្រះមុនីវង្ស",
    nameEn: "Preah Monivong High School Battambang",
    province: "battambang",
    provinceLabel: "ខេត្តបាត់ដំបង",
    type: "high-school",
    labStatus: "STEM LAB PARTNER",
    activeStudents: 380,
    contactPerson: "លោកគ្រូ ប៊ុន ថន (ប្រធានក្លឹបវិទ្យាសាស្ត្រ)",
    email: "monivong.stem@battambang.edu.kh",
    joinedYear: "២០២៤",
    descriptionKm: "បន្ទប់ពិសោធន៍ STEM ប្រចាំខេត្តបាត់ដំបង។ បានបង្កើតគម្រោងទូកបញ្ជាប្រមូលសំរាមក្នុងស្ទឹងសង្កែ និងរ៉ូបូស្រោចទឹកដំណាំ។"
  },
  {
    id: "sch-takhmao-kdl",
    nameKm: "វិទ្យាល័យ ហ៊ុន សែន តាខ្មៅ",
    nameEn: "Hun Sen TaKhmao High School",
    province: "kandal",
    provinceLabel: "ខេត្តកណ្តាល",
    type: "high-school",
    labStatus: "ROBOTICS CLUB",
    activeStudents: 290,
    contactPerson: "លោកគ្រូ ហេង វិចិត្រ",
    email: "takhmao.robot@kandal.edu.kh",
    joinedYear: "២០២៥",
    descriptionKm: "ក្លឹបរ៉ូបូទិកទើបបង្កើតថ្មីដែលប្រើប្រាស់កញ្ចប់ RoboCam Starter Kit និងថ្នាក់បង្រៀនវីដេអូសម្រាប់សិស្សថ្នាក់ទី ១០ និង ១១។"
  },
  {
    id: "sch-kampong-cham-hs",
    nameKm: "វិទ្យាល័យ ព្រះសីហនុ ខេត្តកំពង់ចាម",
    nameEn: "Preah Sihanouk High School Kampong Cham",
    province: "kampong-cham",
    provinceLabel: "ខេត្តកំពង់ចាម",
    type: "high-school",
    labStatus: "ROBOTICS CLUB",
    activeStudents: 240,
    contactPerson: "អ្នកគ្រូ លីលីណា",
    email: "sihanouk.kc@edu.kh",
    joinedYear: "២០២៥",
    descriptionKm: "ក្លឹបរ៉ូបូទិក និងអេឡិចត្រូនិចសហការជាមួយសហភាពសហព័ន្ធយុវជនកម្ពុជាប្រចាំខេត្ត។"
  }
];
