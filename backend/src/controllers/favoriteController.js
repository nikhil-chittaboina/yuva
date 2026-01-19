import Favorite from '../models/Favorite.js';

export const addFavorite = async (req, res, next) => {
  try {
    const { job_id } = req.body;
    const user_id = req.user.userId;

    if (!job_id) {
      return res.status(400).json({ error: 'job_id is required' });
    }

    const existingFavorite = await Favorite.findOne({ user_id, job_id });
    if (existingFavorite) {
      return res.status(409).json({ error: 'Already in favorites' });
    }

    const favorite = new Favorite({ user_id, job_id });
    await favorite.save();

    res.status(201).json({
      message: 'Added to favorites',
      favorite,
    });
  } catch (error) {
    next(error);
  }
};

export const getMyFavorites = async (req, res, next) => {
  try {
    const user_id = req.user.userId;
    const { page = 1, limit = 20 } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const favorites = await Favorite.find({ user_id })
      .populate('job_id')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const totalCount = await Favorite.countDocuments({ user_id });

    res.json({
      favorites: favorites.map((f) => f.job_id),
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

export const removeFavorite = async (req, res, next) => {
  try {
    const { job_id } = req.params;
    const user_id = req.user.userId;

    const favorite = await Favorite.findOneAndDelete({ user_id, job_id });

    if (!favorite) {
      return res.status(404).json({ error: 'Favorite not found' });
    }

    res.json({ message: 'Removed from favorites' });
  } catch (error) {
    next(error);
  }
};
