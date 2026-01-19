import Application from '../models/Application.js';

export const applyForJob = async (req, res, next) => {
  try {
    const { job_id } = req.body;
    const user_id = req.user.userId;

    if (!job_id) {
      return res.status(400).json({ error: 'job_id is required' });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({ user_id, job_id });
    if (existingApplication) {
      return res.status(409).json({ error: 'Already applied for this job' });
    }

    const application = new Application({
      user_id,
      job_id,
      status: 'Applied',
    });

    await application.save();

    res.status(201).json({
      message: 'Application submitted successfully',
      application,
    });
  } catch (error) {
    next(error);
  }
};

export const getMyApplications = async (req, res, next) => {
  try {
    const user_id = req.user.userId;
    const { status, page = 1, limit = 20 } = req.query;

    const filter = { user_id };
    if (status) {
      filter.status = status;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const applications = await Application.find(filter)
      .populate('job_id', 'title department state job_type job_status important_dates')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const totalCount = await Application.countDocuments(filter);

    res.json({
      applications,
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

export const updateApplicationStatus = async (req, res, next) => {
  try {
    const { application_id } = req.params;
    const { status, notes, exam_roll_number } = req.body;
    const user_id = req.user.userId;

    const application = await Application.findOne({ _id: application_id, user_id });
    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    if (status) application.status = status;
    if (notes !== undefined) application.notes = notes;
    if (exam_roll_number !== undefined) application.exam_roll_number = exam_roll_number;

    await application.save();

    res.json({
      message: 'Application updated',
      application,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteApplication = async (req, res, next) => {
  try {
    const { application_id } = req.params;
    const user_id = req.user.userId;

    const application = await Application.findOneAndDelete({
      _id: application_id,
      user_id,
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    res.json({ message: 'Application deleted' });
  } catch (error) {
    next(error);
  }
};
