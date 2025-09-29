type Person = {
    firstName: String,
    lastName: String,
}


function getFullName(input: Person): string {
    
    return `${input.firstName} ${input.lastName}`
}
console.log (getFullName({ firstName: "Try Diana", lastName: "Yunita" }));
console.log (getFullName({ firstName: "Ezra", lastName: "Callahan" }));
console.log (getFullName({ firstName: "Liam", lastName: "Everet" }));
