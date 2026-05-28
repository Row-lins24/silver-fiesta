#include <iostream>
#include <string>
using namespace std;

// ============================================================
//  QUESTION 1 — Car Rental Agency System
//  Abstract base class: Vehicle
//  Derived classes: Car, SUV, Truck
// ============================================================


// ------------------------------------------------------------
// BASE CLASS: Vehicle
// Holds the details every vehicle in our fleet will share.
// calculateRentalCost() is virtual so each vehicle type
// can work out its own pricing.
// ------------------------------------------------------------
class Vehicle {
protected:
    string make;    // e.g. "Toyota"
    string model;   // e.g. "Corolla"
    int    year;    // e.g. 2021

public:
    // Constructor — sets the three common attributes
    Vehicle(string vehicleMake, string vehicleModel, int vehicleYear) {
        make  = vehicleMake;
        model = vehicleModel;
        year  = vehicleYear;
    }

    // Pure virtual — every derived class MUST implement this
    virtual double calculateRentalCost(int numberOfDays) = 0;

    // Handy display method so we can print vehicle info anywhere
    virtual void displayInfo() {
        cout << year << " " << make << " " << model;
    }

    // Virtual destructor — good practice when using inheritance
    virtual ~Vehicle() {
        cout << "Vehicle record cleared." << endl;
    }
};


// ------------------------------------------------------------
// DERIVED CLASS: Car
// A regular passenger car.
// Extra attribute: how many doors it has.
// Pricing: flat daily rate, cheaper because it's a small vehicle.
// ------------------------------------------------------------
class Car : public Vehicle {
private:
    int numberOfDoors;   // most cars have 4, some have 2

public:
    Car(string carMake, string carModel, int carYear, int doors)
        : Vehicle(carMake, carModel, carYear) {
        numberOfDoors = doors;
    }

    // Cars are the cheapest to rent — $40/day base rate
    double calculateRentalCost(int numberOfDays) override {
        double dailyRate = 40.0;
        return dailyRate * numberOfDays;
    }

    void displayInfo() override {
        Vehicle::displayInfo();
        cout << " (Car, " << numberOfDoors << " doors)" << endl;
    }

    ~Car() {
        cout << "Car object destroyed." << endl;
    }
};


// ------------------------------------------------------------
// DERIVED CLASS: SUV
// A bigger family vehicle with all-wheel drive.
// Extra attribute: whether it has all-wheel drive.
// Pricing: slightly more than a car because of size & features.
// ------------------------------------------------------------
class SUV : public Vehicle {
private:
    bool hasAllWheelDrive;   // true = AWD, false = 2WD

public:
    SUV(string suvMake, string suvModel, int suvYear, bool allWheelDrive)
        : Vehicle(suvMake, suvModel, suvYear) {
        hasAllWheelDrive = allWheelDrive;
    }

    // SUVs cost $65/day; AWD models add an extra $10/day
    double calculateRentalCost(int numberOfDays) override {
        double dailyRate = 65.0;
        if (hasAllWheelDrive) {
            dailyRate += 10.0;   // AWD surcharge
        }
        return dailyRate * numberOfDays;
    }

    void displayInfo() override {
        Vehicle::displayInfo();
        string driveType = hasAllWheelDrive ? "AWD" : "2WD";
        cout << " (SUV, " << driveType << ")" << endl;
    }

    ~SUV() {
        cout << "SUV object destroyed." << endl;
    }
};


// ------------------------------------------------------------
// DERIVED CLASS: Truck
// A heavy-duty vehicle for cargo.
// Extra attribute: how many tonnes it can carry.
// Pricing: most expensive because of capacity and fuel costs.
// ------------------------------------------------------------
class Truck : public Vehicle {
private:
    double cargoCapacityTonnes;   // how much cargo it can carry

public:
    Truck(string truckMake, string truckModel, int truckYear, double cargoTonnes)
        : Vehicle(truckMake, truckModel, truckYear) {
        cargoCapacityTonnes = cargoTonnes;
    }

    // Trucks: $80/day base + $5 per tonne of cargo capacity
    double calculateRentalCost(int numberOfDays) override {
        double dailyRate        = 80.0;
        double cargoSurcharge   = cargoCapacityTonnes * 5.0;
        return (dailyRate + cargoSurcharge) * numberOfDays;
    }

    void displayInfo() override {
        Vehicle::displayInfo();
        cout << " (Truck, " << cargoCapacityTonnes << " tonne capacity)" << endl;
    }

    ~Truck() {
        cout << "Truck object destroyed." << endl;
    }
};


// ------------------------------------------------------------
// MAIN — Demo: create one of each vehicle and print rental quotes
// ------------------------------------------------------------
int main() {
    int rentalDays = 3;

    cout << "=======================================" << endl;
    cout << "   SUNRISE CAR RENTAL — PRICE QUOTES   " << endl;
    cout << "=======================================" << endl;
    cout << "Rental period: " << rentalDays << " days" << endl << endl;

    // Create one of each vehicle type
    Car   myCar  ("Toyota", "Corolla", 2022, 4);
    SUV   mySUV  ("Ford",   "Explorer", 2023, true);
    Truck myTruck("Isuzu",  "D-Max",    2021, 2.5);

    // Use a Vehicle pointer to demonstrate polymorphism
    Vehicle* fleet[3];
    fleet[0] = &myCar;
    fleet[1] = &mySUV;
    fleet[2] = &myTruck;

    // Loop through fleet and print each quote
    for (int i = 0; i < 3; i++) {
        cout << "Vehicle : ";
        fleet[i]->displayInfo();
        cout << "Cost    : $" << fleet[i]->calculateRentalCost(rentalDays) << endl;
        cout << "---------------------------------------" << endl;
    }

    return 0;
}
