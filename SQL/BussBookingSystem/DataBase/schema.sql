CREATE TABLE Users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255)

)
CREAT TABLE Buses(
    id INT AUTO_INCREMENT PRIMARY KEY,
    busNumber VARCHAR(255),
    TotalSeats INT,
    availableSeats INT
);

CREATE TABLE Bookings(
    id INT AUTO_INCREMENT PRIMARY KEY,
    SeatNumber VARCHAR(255)
);

CREATE TABLE Payments(
    id INT AUTO_INCREMENT PRIMARY KEY,
    amountPaid Decimal(10,2),
    paymentStatus VARCHAR(255)
)