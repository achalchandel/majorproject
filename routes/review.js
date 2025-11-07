const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js");
const expressError = require("../utils/expressError.js");

const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middleware.js");
const reviewController = require("../controllers/reviews.js");


//validtion reviews



// Reviews rout- post review
router.post("/", isLoggedIn, validateReview, wrapAsync(reviewController.createReview ));

//delete route - review delete
router.delete("/:reviewId",isLoggedIn,  isReviewAuthor, wrapAsync(reviewController.distroyReview));

module.exports = router;