import Job from '../models/Job.js';

export const getJobs = async (req, res, next) => {
  try {
    const { state, job_type, department, qualification, job_status, search, page = 1, limit = 20 } = req.query;

    const filter = {};

    if (state) {
      filter.state = { $in: state.split(',') };
    }
    if (job_type) {
      filter.job_type = { $in: job_type.split(',') };
    }
    if (department) {
      filter.department = { $regex: department, $options: 'i' };
    }
    if (qualification) {
      filter.qualification_required = { $in: qualification.split(',') };
    }
    if (job_status) {
      filter.job_status = job_status;
    }
    if (search) {
      filter.$text = { $search: search };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const jobs = await Job.find(filter)
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ 'important_dates.application_end': -1 });

    const totalCount = await Job.countDocuments(filter);

    res.json({
      jobs,
      pagination: {
        total: totalCount,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(totalCount / parseInt(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getJobById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const job = await Job.findById(id);

    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    res.json(job);
  } catch (error) {
    next(error);
  }
};

export const getJobStats = async (req, res, next) => {
  try {
    const stats = await Job.aggregate([
      {
        $group: {
          _id: '$state',
          total: { $sum: 1 },
          open: { $sum: { $cond: [{ $eq: ['$job_status', 'Open'] }, 1, 0] } },
          upcoming: { $sum: { $cond: [{ $eq: ['$job_status', 'Upcoming'] }, 1, 0] } },
          closed: { $sum: { $cond: [{ $eq: ['$job_status', 'Closed'] }, 1, 0] } },
        },
      },
    ]);

    const typeStats = await Job.aggregate([
      {
        $group: {
          _id: '$job_type',
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]);

    res.json({
      byState: stats,
      byType: typeStats,
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Create a job
export const createJob = async (req, res, next) => {
  try {
    const jobData = req.body;

    // Validate required fields
    if (!jobData.job_id || !jobData.title || !jobData.official_notification_pdf) {
      return res.status(400).json({
        error: 'Missing required fields: job_id, title, official_notification_pdf',
      });
    }

    const job = new Job(jobData);
    await job.save();

    res.status(201).json({
      message: 'Job created successfully',
      job,
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Update a job
export const updateJob = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const job = await Job.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    res.json({ message: 'Job updated', job });
  } catch (error) {
    next(error);
  }
};

// Admin: Delete a job
export const deleteJob = async (req, res, next) => {
  try {
    const { id } = req.params;
    const job = await Job.findByIdAndDelete(id);

    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    next(error);
  }
};
