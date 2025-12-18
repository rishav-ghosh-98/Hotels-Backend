const { initializeDatabase } = require("./db/db.connect");
const Restaurant = require("./models/restaurant.model");
const Hotel = require("./models/hotels.model");
const express = require("express")
const app = express();
app.use(express.json())
initializeDatabase();
const cors = require("cors")
const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200

}
app.use(cors(corsOptions))
const PORT = 5000;
app.listen(PORT,() => {
  console.log("Sucessfully runninng in", PORT)
})
const createRestaurant = async (data) => {
  try {
    const restaurant = new Restaurant(data);
    const savedRestaurant = await restaurant.save();
    console.log("Restaurant Created:", savedRestaurant.name);
    return savedRestaurant;
  } catch (error) {
    console.error("Error creating restaurant:", error);
  }
};
app.post("/restaurants", async(req,res) => {
  try{
      const saveRestaurant = await createRestaurant(req.body);
      res.status(201).json({message:"Restaurant addded successfully", restaurant:saveRestaurant})
  }catch(error){
     res.status(500).json({error:"Failed to add restaurant"})
  }
})

const createHotel = async (data) => {
  try {
    const hotel = new Hotel(data);
    const savedHotel = await hotel.save();
    return savedHotel
  } catch (error) {
    console.error("Error creating hotel:", error);
  }
};
app.post("/hotels", async(req,res) => {
  try{
    const saveHotel = await createHotel(req.body);
    res.status(201).json({message:"Hotel added successfully", hotel:saveHotel})

  }catch(error){
    res.status(500).json({error:"Failed to add hotel"})
  }
})

// const restaurant1 = {
//   name: "Somi",
//   cuisine: ["Greek"],
//   location: "11 Main Road, Gem",
//   rating: 4.3,
//   reviews: [],
//   website: "https://somi-example.com",
//   phoneNumber: "+1234997390",
//   openHours: "Tue-Sun: 11:00 AM - 10:00 PM",
//   priceRange: "$$ (11-30)",
//   reservationsNeeded: false,
//   isDeliveryAvailable: true,
//   menuUrl: "https://somi-example.com/menu",
//   photos: [
//     "https://example.com/somi-photo1.jpg",
//     "https://example.com/somi-photo2.jpg",
//   ],
// };

// const restaurant2 = {
//   name: "Yo China",
//   cuisine: ["Chinese", "Italian"],
//   location: "MG Road, Bangalore",
//   rating: 3.9,
//   reviews: [],
//   website: "https://yo-example.com",
//   phoneNumber: "+1288997392",
//   openHours: "Tue-Sun: 10:00 AM - 11:00 PM",
//   priceRange: "$$$ (31-60)",
//   reservationsNeeded: true,
//   isDeliveryAvailable: false,
//   menuUrl: "https://yo-example.com/menu",
//   photos: [
//     "https://example.com/yo-photo1.jpg",
//     "https://example.com/yo-photo2.jpg",
//     "https://example.com/yo-photo3.jpg",
//   ],
// };

// const newHotel = {
//   name: "New Hotel",
//   category: "Mid-Range",
//   location: "123 Main Street, Frazer Town",
//   rating: 4.0,
//   reviews: [],
//   website: "https://hotel-example.com",
//   phoneNumber: "+1234567890",
//   checkInTime: "2:00 PM",
//   checkOutTime: "12:00 PM",
//   amenities: ["Laundry", "Room Service"],
//   priceRange: "$$$ (31-60)",
//   reservationsNeeded: true,
//   isParkingAvailable: true,
//   isWifiAvailable: true,
//   isPoolAvailable: false,
//   isSpaAvailable: false,
//   isRestaurantAvailable: true,
//   photos: [
//     "https://example.com/hotel-photo1.jpg",
//     "https://example.com/hotel-photo2.jpg",
//   ],
// };
// const newHotel1 = {
//   name: "Lake View",
//   category: "Mid-Range",
//   location: "124 Main Street, Anytown",
//   rating: 3.2,
//   reviews: [],
//   website: "https://lake-view-example.com",
//   phoneNumber: "+1234555890",
//   checkInTime: "2:00 PM",
//   checkOutTime: "12:00 PM",
//   amenities: ["Laundry", "Boating"],
//   priceRange: "$$$ (31-60)",
//   reservationsNeeded: true,
//   isParkingAvailable: false,
//   isWifiAvailable: true,
//   isPoolAvailable: false,
//   isSpaAvailable: false,
//   isRestaurantAvailable: false,
//   photos: ["https://example.com/hotel1-photo1.jpg", "https://example.com/hotel1-photo2.jpg"],
// };
// const newHotel2 = {
//   name: "Sunset Resort",
//   category: "Resort",
//   location: "12 Main Road, Anytown",
//   rating: 4.0,
//   reviews: [],
//   website: "https://sunset-example.com",
//   phoneNumber: "+1299655890",
//   checkInTime: "2:00 PM",
//   checkOutTime: "11:00 AM",
//   amenities: ["Room Service", "Horse riding", "Boating", "Kids Play Area", "Bar"],
//   priceRange: "$$$$ (61+)",
//   reservationsNeeded: true,
//   isParkingAvailable: true,
//   isWifiAvailable: true,
//   isPoolAvailable: true,
//   isSpaAvailable: true,
//   isRestaurantAvailable: true,
//   photos: ["https://example.com/hotel2-photo1.jpg", "https://example.com/hotel2-photo2.jpg"],
// };
const readAllRestaurant = async () => {
  try {
    const allRestaurants = await Restaurant.find();
    console.log(allRestaurants);
    return allRestaurants
  } catch (error) {
    throw error;
  }
};
app.get("/restaurants", async(req,res) => {

  try{
     const restaurants = await readAllRestaurant();
      if(restaurants.length !=0){
      res.json(restaurants)
    }else{
      res.status(404).json({error:"No Restaurants found"})
  }}catch(error){
     res.status(500).json({error:"Failed to fetch restaurants"})
  }
})
const readRestaurantByName = async (name) => {
  try {
    const restaurantName = await Restaurant.findOne({ name: name });
    console.log("Name of Restaurant: ", restaurantName);
    return restaurantName
  } catch (error) {
    throw error;
  }
};
app.get("/restaurants/:restaurantName", async(req,res) => {
  try{
    const restaurant = await(readRestaurantByName(req.params.restaurantName))
    if(restaurant){
      res.send(restaurant)
    }else{
      res.status(404).json({error:"No restaurants found"})
    }

  }catch(error){
    res.status(500).json({error:"Failed to fetch restuarants"})
  }
})
// const hasReservation = async () => {
//   try {
//     const reservationRequired = await Restaurant.find({
//       reservationsNeeded: true,
//     });
//     console.log("Restauurants requiring reservation", reservationRequired);
//   } catch (error) {
//     throw error;
//   }
// };
// const hasDelivery = async () => {
//   try {
//     const deliveryAvailable = await Restaurant.find({
//       isDeliveryAvailable: true,
//     });
//     console.log("Restauurants requiring reservation", deliveryAvailable);
//   } catch (error) {
//     throw error;
//   }
// };
const findRestaurantPhoneNo = async (phoneNumber) => {
  try {
    const findNo = await Restaurant.find({ phoneNumber: phoneNumber });
    console.log("Here is the Restaurant Phone Number", findNo);
    return findNo
  } catch (error) {
    throw error;
  }
};
app.get("/restaurants/directory/:phoneNumber", async(req,res) => {
  try{
      const restaurants = await findRestaurantPhoneNo(req.params.phoneNumber);
      if(restaurants.length !=0){
        res.send(restaurants)
      }else{
        res.status(404).json({error:"No restaurant found"})
      }
  }catch(error){
    res.status(500).json({error:"Failed to fetch restuarants"})
  }
})
const findRestaurantByCuisine = async (cuisine) => {
  try{
      const findCuisine = await Restaurant.find({cuisine: cuisine})
      console.log("The Cuisine is available in" ,findCuisine )
      return findCuisine
  }catch(error){
    throw error
  }
}
app.get("/restaurants/cuisine/:cuisineName", async(req,res) => {
  try{
      const restaurants = await findRestaurantByCuisine(req.params.cuisineName)
      if(restaurants.length !=0){
        res.send(restaurants)
      }else{
         res.status(404).json({error:"No restaurant found"})
      }
  }catch(error){
     res.status(500).json({error:"Failed to fetch restuarants"})
  }
})
const findHotelByLocation = async(location) => {
  try{
    const findLocation = await Restaurant.findOne({location:location});
    console.log("The location is", findLocation)
    return findLocation
  }catch(error){
    throw error
  }
}
app.get("/restaurants/location/:restaurantLocation", async(req,res) => {
  try{
     const restaurants = await findHotelByLocation(req.params.restaurantLocation)
      if(restaurants){
        res.send(restaurants)
      }else{
         res.status(404).json({error:"No restaurant found"})
  }}catch(error){
     res.status(500).json({error:"Failed to fetch restuarants"})
  }
})
const readAllHotels = async() => {
  try{
      const allHotels = await Hotel.find();
      console.log("All Hotels", allHotels)
      return allHotels
  }catch(error){

  }
}
app.get("/hotels", async(req,res) => {
    const hotels = await readAllHotels();
    try{
      if(hotels.length !=0){
        res.send(hotels)
      }else{
        res.status(404).json({error:"No Hotels found"})
      }
    }catch(error){
      res.status(500).json({error:"Failed to fetch Hotels"})
    }
})
const readHotelByName = async (name) => {
  try {
    const hotelName = await Hotel.findOne({ name: name });
    console.log("Name of Hotel: ", hotelName);
    return hotelName
  } catch (error) {
    throw error;
  }
};
app.get("/hotels/:hotelName", async(req,res) => {
    try{
      const hotel = await readHotelByName(req.params.hotelName);
      if(hotel){
        res.send(hotel)
      }else{
        res.status(404).json({error:"No Hotels found"})
      }
    }catch(error){
      res.status(500).json({error:"Failed to fetch Hotels"})
    }
})
const readHotelByPhone = async (phoneNumber) => {
  try {
    const hotel = await Hotel.findOne({ phoneNumber });
    console.log("Hotel with phone number", phoneNumber, ":\n", hotel);
    return hotel
  } catch (error) {
    console.error("Error reading hotel by phone number:", error);
  }
};
app.get("/hotels/directory/:phoneNumber", async(req,res) => {
   try{
      const hotel = await readHotelByPhone(req.params.phoneNumber);
      if(hotel){
        res.send(hotel)
      }else{
        res.status(404).json({error:"No Hotels found"})
      }
    }catch(error){
      res.status(500).json({error:"Failed to fetch Hotels"})
    }
  
})
const readHotelsByRating = async (rating) => {
  try {
    const hotels = await Hotel.find({ rating });
    console.log(`Hotels with rating ${rating}:`, hotels);
    return hotels
  } catch (error) {
    console.error(error);
  }
};
app.get("/hotels/rating/:hotelRating", async(req,res)=> {
   try{
      const hotels = await readHotelsByRating(req.params.hotelRating);
      if(hotels.length !=0){
        res.send(hotels)
      }else{
        res.status(404).json({error:"No Hotels found"})
      }
    }catch(error){
      res.status(500).json({error:"Failed to fetch Hotels"})
    }
})
const findHotelCategory = async(category)=> {
  try{
      const hotelCategory = await Hotel.find({category});
      console.log("Hotel Category", hotelCategory)
      return hotelCategory
  }catch(error){
      throw error
  }
}
app.get("/hotels/category/:hotelCategory", async(req,res)=> {
   try{
      const hotels = await findHotelCategory(req.params.hotelCategory);
      if(hotels.length !=0){
        res.send(hotels)
      }else{
        res.status(404).json({error:"No Hotels found"})
      }
    }catch(error){
      res.status(500).json({error:"Failed to fetch Hotels"})
    }
})
// const hotelHasParking = async() => {
//   try{
//       const isThereParking = await Hotel.find({isParkingAvailable : true});
//       console.log("If Hotel has parking" , isThereParking)
//   }catch(error){
//     throw error
//   }

// }
// const hasRestaurant = async() => {
//   try{
//     const hasRestaurantinHotel = await Hotel.find({isRestaurantAvailable: true});
//     console.log("Has restaurant",hasRestaurantinHotel )
//   }catch(error){
//       throw error
//   }
// }


// const hotelPriceRange = async(priceRange) => {
//   const priceRangeofRestauarant = await Hotel.find({priceRange});
//   console.log("Price Range" , priceRangeofRestauarant)
// }

const updateRestaurantByCuisine = async (restaurantId, updatedRestaurant) => {
  try{
      const updateRestaurantCuisine = await Restaurant.findByIdAndUpdate(restaurantId, updatedRestaurant, {new:true})
      return updateRestaurantCuisine
  }catch(error){
    console.log("Error occured while updating Restaurant")
  }
}
app.post("/restaurants/:restaurantId", async(req,res)=> {
  try{

    const updateCuisine = await updateRestaurantByCuisine(req.params.restaurantId,req.body)
    if(updateCuisine){
      res.status(200).json({message:"Cuisine updated", cuisine: updateCuisine})
    }else{
      res.status(404).json({message:"Cuisine not updated"})
    }
  }catch(error){
    res.status(500).json({error:"Failed to update restaurant"})
  }
})

// const updateRestaurantByName = async (restaurantName, dataToUpdate) => {
//   try{
//     const updatedRestaurantName = await Restaurant.findOneAndUpdate({name:restaurantName}, dataToUpdate, {new:true})
//     console.log("Updated Name", updatedRestaurantName)
//   }catch(error){
//     console.log("Error occured while updating Restaurant Name")
//   }
// }
// const updateRestaurantPhoneNumber = async (restaurantNo, dataToUpdate) => {
//   try{
//     const updateNumber = await Restaurant.findOneAndUpdate({phoneNumber:restaurantNo}, dataToUpdate, {new:true})
//     console.log("Updated Phone Number", updateNumber)
//   }catch(error){
//     console.log("Error occured while updating Number")
//   }
// }
const updateHotelByRating = async (dataId, dataToUpdate) => {
  try{
      const updateRating = await Hotel.findByIdAndUpdate(dataId, dataToUpdate,{new:true})
      return updateRating
  }catch(error){
    console.log("Error occured while updatind Hotel Data")
  }
}
app.post("/hotels/:hotelId", async(req,res) => {
  try{
    const updatedRating = await updateHotelByRating(req.params.hotelId, req.body)
    if(updatedRating){
      res.status(200).json({message:"Rating updated", hotel: updatedRating})
    }else{
      res.status(404).json({message:"Rating not updated"})
    }
  }catch(error){
    res.status(500).json({error:"Failed to update Rating"})
  }
})
// const updateHotelName = async (hotelName, dataToUpdate) => {
//   try{
//       const updateName = await Hotel.findOneAndUpdate({name:hotelName}, dataToUpdate, {new:true})
//       console.log("Updated Hotel Name",updateName)
//   }catch(error){
//       console.log("Error occured while updating Name")
//   }
// }
// const updateHotelByPhone = async (phoneNumber, dataToUpdate) => {
//   try {
//     const updatedHotel = await Hotel.findOneAndUpdate(
//       { phoneNumber: phoneNumber },
//       dataToUpdate,
//       { new: true}
//     );
//     console.log("Updated Hotel:", updatedHotel);
//   } catch (error) {
//     console.log("Error occurred while updating hotel:", error.message);
//   }
// };
const deleteRestaurantById = async (restaurantId) => {
  try{
      const deleteRestaurant = await Restaurant.findByIdAndDelete(restaurantId)
      console.log(deleteRestaurant)
      return deleteRestaurant
  }catch(error){
    console.log("Error in deleting Restaurant", error)
  }
}
app.delete("/restaurants/:restaurantId", async(req,res)=> {
  try{
    const deletedRestaurant = await deleteRestaurantById(req.params.restaurantId)
    res.status(200).json({message:"Restaurant deleted successfully"})
  }catch(error){
    res.status(500).json({error:"Failed in deleting restaurant"})
  }
})
// const deleteRestaurantByName  = async (restuarantName) => {
//   try{
//      const deleteRestaurantName = await Restaurant.findOneAndDelete({name: restuarantName})
//       console.log("This Restaurant was deleted",deleteRestaurantName)
//   }catch(error){
//     console.log("Error in deleting Restaurant Name")
//   }
// }
const deleteHotelById  = async (hotelId) => {
  try{
      const deleteHotelId = await Hotel.findByIdAndDelete(hotelId)
      console.log("The hotel that was deleted is:", deleteHotelId)
      return deleteHotelId
  }catch(error){
    console.log("Error in deleting Hotel", error)
  }
}
app.delete("/hotels/:hotelId", async(req,res)=> {
  try{
    const deletedHotel = await deleteHotelById(req.params.hotelId)
    res.status(200).json({message:"Hotel deleted successfully"})
  }catch(error){
    res.status(500).json({error:"Failed in deleting hotel"})
  }
})
// const deleteHotelByPhoneNumber = async (hotelPhn) => {
//    try{
//       const deleteHotelName = await Hotel.findOneAndDelete({phoneNumber: hotelPhn})
//       console.log("The hotel that was deleted is:", deleteHotelName)
//   }catch(error){
//     console.log("Error in deleting Hotel", error)
//   }
// }
// (async () => {
//   // await createRestaurant(restaurant1);
//   // await createRestaurant(restaurant2);
//   // await createHotel(newHotel1);
//   // await createHotel(newHotel2);
//   // await readAllRestaurant()
//   // await readRestaurantByName("Cha Cha")
//   //  await hasReservation()
//   //  await hasDelivery()
//   // await findRestaurantPhoneNo("+1288997392");
//   // await findRestaurantByCuisine("Italian");
//   // await readAllHotels();
//   // await readHotelByName("Lake View");
//   // await hotelHasParking();
//   // await hasRestaurant();
//   // await findHotelCategory("Mid-Range");
//   // await hotelPriceRange("$$$$ (61+)");
//   // await readHotelsByRating(4.0);
//   // await readHotelByPhone("+1299655890");
//   // await updateRestaurantById("691501d5bac3769c5199958b", {rating: 4.1})
//   // await updateRestaurantByName("Somi", {name: "Som Sarovar"})
//   // await updateRestaurantPhoneNumber("+1288997392", {isDeliveryAvailable:true})
//   // await updateHotelById("69150dacbb13870a48199b2c", {checkOutTime:"11:00 AM"})
//   // await updateHotelName("Sunset Resort", {rating: 4.2})
//   // await updateHotelByPhone("+1299655890", { phone: "+1997687392" });
//   // await deleteRestaurantById("691502ef81dd5d21dca1ba96")
//   // await deleteRestaurantByName("Somi")
//   // await deleteHotelById("69127a2d17383429a92a9117")
//   await deleteHotelByPhoneNumber("+1234567890")
//   process.exit();
// })();
