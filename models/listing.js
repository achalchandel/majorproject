const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

let listingSchema = Schema({
  title:{
    type: String,
     required: true,
  },
  description: String,
  

//   image: {
//   filename: String,
//   url: {
//     type: String,
//     default: "https://plus.unsplash.com/premium_photo-1719943510748-4b4354fbcf56?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

//     // set: (v) => v === ""? "https://plus.unsplash.com/premium_photo-1719943510748-4b4354fbcf56?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" : v,

//     set: function(v) {
//           if(typeof v !== "string" || v.trim() ==="") {
//             return "https://plus.unsplash.com/premium_photo-1719943510748-4b4354fbcf56?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
//           }
//           return v;
//     }
//   }
// },

image : {
  url : String,
  filename: String,
  
},
  price: Number,
  location: String,
  country: String,

  reviews : [
    {
      type: Schema.Types.ObjectId,
      ref: "Review"
    }
  ],
  owner : {
    type: Schema.Types.ObjectId,
    ref: "User"
  }
});


listingSchema.post("findOneAndDelete", async(listing) => {
  if(listing) {
    await Review.deleteMany({_id: {$in: listing.reviews}})
  }
});

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;