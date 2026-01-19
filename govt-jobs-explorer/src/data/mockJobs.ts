export interface Job {
  job_id: string;
  title: string;
  state: "Telangana" | "Andhra Pradesh" | "Both";
  department: string;
  job_type: "State Govt" | "Central Govt" | "Police" | "Education" | "Health" | "Engineering";
  qualification_required: string[];
  total_vacancies: string;
  age_limit: {
    minimum: string;
    maximum: string;
    relaxation: string;
  };
  application_fee: {
    general: string;
    reserved: string;
  };
  important_dates: {
    notification_release: string;
    application_start: string;
    application_end: string;
    exam_date: string;
    result_date: string;
  };
  selection_process: string[];
  salary_details: string;
  official_notification_pdf: string;
  official_application_link: string;
  official_website: string;
  job_status: "Upcoming" | "Open" | "Closed";
  summary: string;
  source_verification: {
    verified: boolean;
    source_domain: string;
    last_checked: string;
  };
}

export const mockJobs: Job[] = [
  {
    job_id: "TSPSC-2024-GR1",
    title: "Group-I Services Recruitment",
    state: "Telangana",
    department: "Telangana State Public Service Commission",
    job_type: "State Govt",
    qualification_required: ["Degree", "Post Graduate"],
    total_vacancies: "563",
    age_limit: {
      minimum: "18",
      maximum: "44",
      relaxation: "5 years for SC/ST/BC"
    },
    application_fee: {
      general: "₹200",
      reserved: "₹80"
    },
  important_dates: {
    notification_release: "2026-01-10",
    application_start: "2026-01-15",
    application_end: "2026-03-15",
    exam_date: "2026-06-10",
    result_date: "NOT AVAILABLE"
  },
    selection_process: ["Written Exam", "Interview", "Document Verification"],
    salary_details: "₹60,000 - ₹1,97,000 (Level 14)",
    official_notification_pdf: "https://tspsc.gov.in/notifications/group1-2024.pdf",
    official_application_link: "https://tspsc.gov.in/apply",
    official_website: "https://tspsc.gov.in",
    job_status: "Open",
    summary: "TSPSC Group-I Services recruitment for various administrative positions in Telangana state government departments including Collectors, DSPs, and other gazetted officers.",
    source_verification: {
      verified: true,
      source_domain: "tspsc.gov.in",
      last_checked: "2025-01-19T10:00:00Z"
    }
  },
  {
    job_id: "APPSC-2024-GR2",
    title: "Group-II Services Examination",
    state: "Andhra Pradesh",
    department: "Andhra Pradesh Public Service Commission",
    job_type: "State Govt",
    qualification_required: ["Degree"],
    total_vacancies: "897",
    age_limit: {
      minimum: "18",
      maximum: "42",
      relaxation: "5 years for reserved categories"
    },
    application_fee: {
      general: "₹250",
      reserved: "₹120"
    },
  important_dates: {
    notification_release: "2026-01-05",
    application_start: "2026-01-10",
    application_end: "2026-02-28",
    exam_date: "2026-07-15",
    result_date: "NOT AVAILABLE"
  },
    selection_process: ["Screening Test", "Main Exam", "Interview"],
    salary_details: "₹35,000 - ₹1,00,000",
    official_notification_pdf: "https://psc.ap.gov.in/notifications/group2-2024.pdf",
    official_application_link: "https://psc.ap.gov.in/apply",
    official_website: "https://psc.ap.gov.in",
    job_status: "Open",
    summary: "APPSC Group-II recruitment for Deputy Tahsildars, Assistant Commercial Tax Officers, Excise Superintendents and other non-gazetted posts.",
    source_verification: {
      verified: true,
      source_domain: "psc.ap.gov.in",
      last_checked: "2025-01-19T10:00:00Z"
    }
  },
  {
    job_id: "TSPOLICE-2024-CONST",
    title: "Police Constable Recruitment",
    state: "Telangana",
    department: "Telangana State Level Police Recruitment Board",
    job_type: "Police",
    qualification_required: ["Inter", "10th"],
    total_vacancies: "16,614",
    age_limit: {
      minimum: "18",
      maximum: "26",
      relaxation: "3-5 years for reserved categories"
    },
    application_fee: {
      general: "₹800",
      reserved: "₹400"
    },
  important_dates: {
    notification_release: "2026-01-05",
    application_start: "2026-01-10",
    application_end: "2026-02-28",
    exam_date: "2026-04-20",
    result_date: "NOT AVAILABLE"
  },
    selection_process: ["Written Exam", "Physical Test", "Medical Exam", "Document Verification"],
    salary_details: "₹25,000 - ₹80,000 (Pay Level 4)",
    official_notification_pdf: "https://tslprb.in/notifications/constable-2024.pdf",
    official_application_link: "https://tslprb.in/apply",
    official_website: "https://tslprb.in",
    job_status: "Open",
    summary: "Large-scale recruitment for Civil Police Constables in Telangana. Includes positions for AR, TSSP, SPF and other wings.",
    source_verification: {
      verified: true,
      source_domain: "tslprb.in",
      last_checked: "2025-01-19T09:00:00Z"
    }
  },
  {
    job_id: "TSDSC-2024-SGT",
    title: "District Selection Committee - School Assistant",
    state: "Telangana",
    department: "Department of School Education",
    job_type: "Education",
    qualification_required: ["Degree", "BTech", "BEd"],
    total_vacancies: "11,062",
    age_limit: {
      minimum: "18",
      maximum: "44",
      relaxation: "As per GO rules"
    },
    application_fee: {
      general: "₹1000",
      reserved: "₹500"
    },
  important_dates: {
    notification_release: "2026-01-02",
    application_start: "2026-01-08",
    application_end: "2026-02-15",
    exam_date: "2026-03-25",
    result_date: "NOT AVAILABLE"
  },
    selection_process: ["Written Exam", "Document Verification"],
    salary_details: "₹28,000 - ₹78,000",
    official_notification_pdf: "https://schooledu.telangana.gov.in/dsc-notification.pdf",
    official_application_link: "https://schooledu.telangana.gov.in/apply",
    official_website: "https://schooledu.telangana.gov.in",
    job_status: "Open",
    summary: "DSC recruitment for School Assistants, Secondary Grade Teachers, and Language Pandits in government schools across Telangana.",
    source_verification: {
      verified: true,
      source_domain: "schooledu.telangana.gov.in",
      last_checked: "2025-01-18T15:00:00Z"
    }
  },
  {
    job_id: "SSC-2024-CGL",
    title: "Combined Graduate Level Examination",
    state: "Both",
    department: "Staff Selection Commission",
    job_type: "Central Govt",
    qualification_required: ["Degree"],
    total_vacancies: "17,727",
    age_limit: {
      minimum: "18",
      maximum: "32",
      relaxation: "5 years for SC/ST"
    },
    application_fee: {
      general: "₹100",
      reserved: "₹0"
    },
  important_dates: {
    notification_release: "2025-12-15",
    application_start: "2025-12-20",
    application_end: "2026-02-20",
    exam_date: "2026-04-01",
    result_date: "NOT AVAILABLE"
  },
    selection_process: ["Tier-I Exam", "Tier-II Exam", "Document Verification"],
    salary_details: "₹25,500 - ₹1,51,100",
    official_notification_pdf: "https://ssc.nic.in/notifications/cgl-2024.pdf",
    official_application_link: "https://ssc.nic.in",
    official_website: "https://ssc.nic.in",
    job_status: "Open",
    summary: "SSC CGL recruitment for various Group B and C posts in central government ministries and departments across India.",
    source_verification: {
      verified: true,
      source_domain: "ssc.nic.in",
      last_checked: "2025-01-19T08:00:00Z"
    }
  },
  {
    job_id: "APHEALTH-2024-MO",
    title: "Medical Officer Recruitment",
    state: "Andhra Pradesh",
    department: "AP Medical & Health Department",
    job_type: "Health",
    qualification_required: ["MBBS", "Post Graduate"],
    total_vacancies: "1,250",
    age_limit: {
      minimum: "22",
      maximum: "42",
      relaxation: "5 years for reserved categories"
    },
    application_fee: {
      general: "₹500",
      reserved: "₹250"
    },
  important_dates: {
    notification_release: "2026-01-01",
    application_start: "2026-01-15",
    application_end: "2026-03-15",
    exam_date: "NOT AVAILABLE",
    result_date: "NOT AVAILABLE"
  },
    selection_process: ["Interview", "Document Verification"],
    salary_details: "₹56,100 - ₹1,77,500",
    official_notification_pdf: "https://cfw.ap.nic.in/notifications/mo-2024.pdf",
    official_application_link: "https://cfw.ap.nic.in/apply",
    official_website: "https://cfw.ap.nic.in",
    job_status: "Upcoming",
    summary: "Recruitment of Medical Officers in PHCs and CHCs across Andhra Pradesh under the Health Department.",
    source_verification: {
      verified: true,
      source_domain: "cfw.ap.nic.in",
      last_checked: "2025-01-19T11:00:00Z"
    }
  },
  {
    job_id: "RRB-2024-NTPC",
    title: "Railway NTPC Graduate Level Posts",
    state: "Both",
    department: "Railway Recruitment Board",
    job_type: "Central Govt",
    qualification_required: ["Degree", "Diploma"],
    total_vacancies: "35,208",
    age_limit: {
      minimum: "18",
      maximum: "33",
      relaxation: "5 years for SC/ST"
    },
    application_fee: {
      general: "₹500",
      reserved: "₹250"
    },
  important_dates: {
    notification_release: "2025-12-10",
    application_start: "2025-12-20",
    application_end: "2026-02-28",
    exam_date: "2026-05-15",
    result_date: "NOT AVAILABLE"
  },
    selection_process: ["CBT Stage-I", "CBT Stage-II", "Typing Test", "Document Verification"],
    salary_details: "₹29,200 - ₹92,300",
    official_notification_pdf: "https://www.rrbsecunderabad.nic.in/ntpc-2024.pdf",
    official_application_link: "https://www.rrbapply.gov.in",
    official_website: "https://www.rrbsecunderabad.nic.in",
    job_status: "Open",
    summary: "Railway NTPC recruitment for Station Master, Goods Guard, Commercial Apprentice and other graduate level posts.",
    source_verification: {
      verified: true,
      source_domain: "rrbsecunderabad.nic.in",
      last_checked: "2025-01-19T07:00:00Z"
    }
  },
  {
    job_id: "TSGENCO-2024-AE",
    title: "Assistant Engineer Recruitment",
    state: "Telangana",
    department: "TS GENCO & TRANSCO",
    job_type: "Engineering",
    qualification_required: ["BTech", "BE"],
    total_vacancies: "1,540",
    age_limit: {
      minimum: "18",
      maximum: "44",
      relaxation: "5 years for reserved categories"
    },
    application_fee: {
      general: "₹1200",
      reserved: "₹600"
    },
  important_dates: {
    notification_release: "2025-12-01",
    application_start: "2025-12-10",
    application_end: "2026-02-25",
    exam_date: "2026-05-05",
    result_date: "NOT AVAILABLE"
  },
    selection_process: ["Written Exam", "Interview", "Document Verification"],
    salary_details: "₹53,495 - ₹1,22,230",
    official_notification_pdf: "https://tsgenco.co.in/notifications/ae-2024.pdf",
    official_application_link: "https://tsgenco.co.in/careers",
    official_website: "https://tsgenco.co.in",
    job_status: "Open",
    summary: "TSGENCO AE recruitment for Electrical, Mechanical, Civil and Electronics engineering branches in power generation and transmission.",
    source_verification: {
      verified: true,
      source_domain: "tsgenco.co.in",
      last_checked: "2025-01-19T06:00:00Z"
    }
  }
];

export const qualifications = [
  "10th",
  "Inter",
  "Diploma",
  "Degree",
  "BTech",
  "BE",
  "BEd",
  "MBBS",
  "Post Graduate"
];

export const departments = [
  "TSPSC",
  "APPSC",
  "Police Recruitment",
  "Education Department",
  "Health Department",
  "SSC",
  "Railway",
  "Power Sector"
];

export const jobTypes = [
  "State Govt",
  "Central Govt",
  "Police",
  "Education",
  "Health",
  "Engineering"
];

export const states = ["Telangana", "Andhra Pradesh", "Both"];
