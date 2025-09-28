//Classes defines how objects should be created.
class Student{
    constructor(name, grade){
        this.name = name;
        this.grade = grade;
    }
    showResult(){
        return '${this.name} scored grade ${this.grade}';
    }
}

//creating an object from the class 
const student1 = new Student("Amaka", "A");
console.log(student1.showResult());
//This will display as: Amaka scored grade A
