const mongoose = require('mongoose');
const User = require('../models/User');

/*
// [Gen AI Use] ChatGPT Prompt:
I have an app that uses MongoDB with Mongoose. Each user has a ratedPosts
array of { post, value }, where post is a Post's ObjectId and value is a
rating from 1 to 5.
Write an async function summarizeRatings(postIds) to combine all users'
ratings for each post in the list, and return a Map from post id (string)
to { rating, ratingCount }, where rating is the average (rounded to 1 decimal)
and ratingCount is the number of ratings.
Do not include posts that have no ratings.

// [Gen AI Use] LLM Response Start

// Returns rating and ratingCount
const summarizeRatings = async (postIds) => {
  const ids = postIds.map((id) => new mongoose.Types.ObjectId(String(id)));

  const rows = await User.aggregate([
    // only users who rated at least one of these posts
    { $match: { 'ratedPosts.post': { $in: ids } } },
    // one row per rating instead of one row per user
    { $unwind: '$ratedPosts' },
    // drop that user's ratings for other posts
    { $match: { 'ratedPosts.post': { $in: ids } } },
    // average and count per post
    {
      $group: {
        _id: '$ratedPosts.post',
        average: { $avg: '$ratedPosts.value' },
        count: { $sum: 1 },
      },
    },
  ]);

  const map = new Map();
  rows.forEach((row) => {
    map.set(String(row._id), {
      rating: Math.round(row.average * 10) / 10,
      ratingCount: row.count,
    });
  });
  return map;
};

// [Gen AI Use] LLM Response End

// [Gen AI Use] Reflection: 
Used it as is, as I am not as familiar with MongoDB querying.
It helped me understood the pattern of the query and it worked as I expected.
*/

// Returns rating and ratingCount
const summarizeRatings = async (postIds) => {
  const ids = postIds.map((id) => new mongoose.Types.ObjectId(String(id)));

  const rows = await User.aggregate([
    // only users who rated at least one of these posts
    { $match: { 'ratedPosts.post': { $in: ids } } },
    // one row per rating instead of one row per user
    { $unwind: '$ratedPosts' },
    // drop that user's ratings for other posts
    { $match: { 'ratedPosts.post': { $in: ids } } },
    // average and count per post
    {
      $group: {
        _id: '$ratedPosts.post',
        average: { $avg: '$ratedPosts.value' },
        count: { $sum: 1 },
      },
    },
  ]);

  const map = new Map();
  rows.forEach((row) => {
    map.set(String(row._id), {
      rating: Math.round(row.average * 10) / 10,
      ratingCount: row.count,
    });
  });
  return map;
};

module.exports = summarizeRatings;
