import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    job_id: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      index: true,
    },
    state: {
      type: String,
      default: 'Pan-India',
      index: true,
    },
    department: {
      type: String,
      required: true,
      index: true,
    },
    job_type: {
      type: String,
      default: 'Other',
      index: true,
    },
    qualifications: {
      type: [String],
      default: [],
    },
    qualification_required: {
      type: [String],
      default: [],
    },
    total_vacancies: {
      type: String,
      default: 'NOT AVAILABLE',
    },
    age_limit: {
      minimum: {
        type: Number,
        default: null,
      },
      maximum: {
        type: Number,
        default: null,
      },
      relaxation: {
        type: String,
        default: 'NOT AVAILABLE',
      },
    },
    application_fee: {
      general: {
        type: String,
        default: 'NOT AVAILABLE',
      },
      reserved: {
        type: String,
        default: 'NOT AVAILABLE',
      },
    },
    application_start: {
      type: Date,
      default: null,
    },
    application_deadline: {
      type: Date,
      default: null,
    },
    exam_date: {
      type: Date,
      default: null,
    },
    important_dates: {
      notification_release: {
        type: String,
        default: 'NOT AVAILABLE',
      },
      application_start: {
        type: String,
        default: 'NOT AVAILABLE',
      },
      application_end: {
        type: String,
        default: 'NOT AVAILABLE',
      },
      exam_date: {
        type: String,
        default: 'NOT AVAILABLE',
      },
      result_date: {
        type: String,
        default: 'NOT AVAILABLE',
      },
    },
    selection_process: {
      type: [String],
      default: [],
    },
    salary_details: {
      type: String,
      default: 'NOT AVAILABLE',
    },
    official_pdf: {
      type: String,
      default: null,
    },
    official_notification_pdf: {
      type: String,
      default: null,
    },
    official_application_link: {
      type: String,
      default: 'NOT AVAILABLE',
    },
    official_website: {
      type: String,
      default: null,
    },
    job_status: {
      type: String,
      enum: ['Upcoming', 'Open', 'Closed'],
      default: 'Open',
      index: true,
    },
    description: {
      type: String,
      default: 'See official notification for details',
    },
    summary: {
      type: String,
      default: 'Government Job Notification',
    },
    source_verification: {
      type: String,
      default: 'Official Government Website',
    },
  },
  { timestamps: true }
);

// Compound indexes for better query performance
jobSchema.index({ state: 1, job_status: 1 });
jobSchema.index({ department: 1, job_type: 1 });
jobSchema.index({ title: 'text', summary: 'text' }); // Full-text search

export default mongoose.model('Job', jobSchema);
