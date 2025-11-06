var people = new Array(
    {
        name: "Denis",
        age: 18,
        isStudent: true
    },
    {
        name: "Mikhail",
        age: 50,
        isStudent: false
    }
);

for(let a = 0; a < people.length; a++){
    let nameString = "Vārds: ";
    nameString += people[a].name;
    console.log(nameString);
}