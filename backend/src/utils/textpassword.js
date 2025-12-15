 import bcrypt from "bcryptjs";

 const plainPassword = "Ananya@123";
 const hashedFromDB =
   "$2b$10$obJ57I8wOyRxeb0Q1dbSFu85Z7CYjbH6mbxfhYTtlGcNmw2YIQa2C"; // paste your exact password hash from MongoDB

const match = await bcrypt.compare(plainPassword, hashedFromDB);
 console.log("Match result:", match);
//  import bcrypt from "bcryptjs";

// const plainPassword = "Ananya@123";

// bcrypt.hash(plainPassword, 10).then((hash) => {
//   console.log("New hash to use:", hash);
// });
