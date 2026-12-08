class Student{

    student(fname:string){
        console.log("Student First Name:"+fname)
    }
    student_(fname:string,marks:number){
        console.log("FirstName:"+fname+" "+"Marks:"+marks)
    }

}


const std1 = new Student()
std1.student("Ramya")
std1.student_("Ramya",100)
