const tripsEndpoint = "http://localhost:3000/api/trips";

const options = {
  method: "GET",
  headers: {
    Accept: "application/json",
  },
};

const travel = async function (req, res, next) {
  // console.log("TRAVEL CONTROLLER BEGIN");

  await fetch(tripsEndpoint, options)
    .then((res) => res.json())
    .then((json) => {
      let message = null;

      // Validate API response is an array
      if (!(json instanceof Array)) {
        message = "API lookup error";
        json = []; // Reset so UI doesn't break
      } else {
        // No trips in the database
        if (!json.length) {
          message = "No trips exist in our database!";
        }
      }

      res.render("travel", { 
        title: "Travlr Getaways", 
        trips: json, 
        message 
      });
    })
    .catch((err) => res.status(500).send(err.message));
};

module.exports = {
  travel,
};