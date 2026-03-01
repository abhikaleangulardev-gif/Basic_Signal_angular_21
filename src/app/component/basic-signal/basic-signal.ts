import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-basic-signal',
  imports: [],
  templateUrl: './basic-signal.html',
  styleUrl: './basic-signal.css',
})
export class BasicSignal {
  fullname = signal('abhishek kale');
  age = signal(20);
  isActive = signal(true);

  //object
  myStudent = signal({
    firstname: 'mohit',
    lastname: 'kale',
    age: 24,
    branch: 'civil Enggg'
  });

  // Array
  myPassagename = signal(['abhishek', 'reena', 'mohit', 'meena', 'radha', 'alok']);

  // array of object
  myUserList = signal([
    { firstname: 'rahul', lastname: 'patil', age: 23 },
    { firstname: 'amit', lastname: 'sharma', age: 25 },
    { firstname: 'pooja', lastname: 'deshmukh', age: 22 },
    { firstname: 'sneha', lastname: 'jadhav', age: 24 },
    { firstname: 'rohit', lastname: 'kale', age: 26 }
  ]);


  // array of object inside other object

  patientName = signal([
    {
      patientDetails: {
        firstName: "Rahul",
        lastName: "Patil",
        age: 30,
        disease: "Fever"
      }
    },
    {
      patientDetails: {
        firstName: "Sneha",
        lastName: "Jadhav",
        age: 25,
        disease: "Cold"
      }
    },
    {
      patientDetails: {
        firstName: "Amit",
        lastName: "Sharma",
        age: 40,
        disease: "Diabetes"
      }
    }
  ]);
}
