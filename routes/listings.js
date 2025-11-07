const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");

const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js");
const listingController = require("../controllers/listings.js");

const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});



//router.route -
router.route("/").get(  wrapAsync(listingController.index ))
                 .post( isLoggedIn,validateListing,   upload.single('listing[image][url]'), wrapAsync( listingController.createlisting ));
                


router.get("/new", isLoggedIn, listingController.renderNewForm );


router.route("/:id").get( wrapAsync(listingController.showlisting))
                    .put(isLoggedIn, isOwner,upload.single('listing[image][url]'), validateListing,  wrapAsync( listingController.updateListing))
                    .delete( isLoggedIn, isOwner, wrapAsync( listingController.distroyListing));

// edit route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync( listingController.renderEditForm));

module.exports = router;
