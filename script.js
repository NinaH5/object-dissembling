let user={
    names: "Nerissa",
    age: 17,
    city: "Beirut",
}
const {names, age, city}=user;
document.getElementById("name").innerHTML="Name: "+ names;
document.getElementById("age").innerHTML="Age: "+age;
document.getElementById("city").innerHTML="City: "+ city;