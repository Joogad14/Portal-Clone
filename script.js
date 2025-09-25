const allCourses  = []
let editIndex;

const addCourse = () => {
    if (course.value === "" || courseTitle.value === "" || instructor.value === "") {
        errorMsg.style.display = 'block'
       
        setTimeout (() => {
             errorMsg.style.display = 'none'
        }, 3000)
        throw new Error ("No no now")
    } else {
        errorMsg.style.display = 'none'
       allButtons.style.display = 'block'
        initialMsg.style.display = 'none'
        let courseObj = {
            courseId: course.value,
            title: courseTitle.value,
            ins: instructor.value
        }
        console.log(courseObj);
        allCourses.push(courseObj)
         document.getElementById('course').value = ""
         document.getElementById('courseTitle').value = ""
         document.getElementById('instructor').value = ""
         console.log(allCourses);
        showCourses()
        
    }
}

const edit = () => {
    if (editedCourse.value === "" || editedCourseTitle.value === "" || editedInstructor.value === "") {
        alert ('fill in the empty spaces')
    } else {
        let newCourseObj =  {
            courseId: editedCourse.value,
            title: editedCourseTitle.value,
            ins: editedInstructor.value
        }
        console.log(newCourseObj);
        allCourses.splice(editIndex,1,newCourseObj)
        showCourses
        ()
    }
}

function deleteOne(index) {
    var confam = confirm('Are you sure you want to delete')
    if (confam === true) {
        console.log(index);
        allCourses.splice(index, 1)
        showCourses() 
    } else {
        showCourses()
    }
}

function deleteFirst() {
     allCourses.pop()
     showCourses()
}

function addStart() {
    var newInput = prompt('Enter Your Course')
    allCourses.unshift (newInput)
    showCourses()
}

function deleteAll() {
    var confam = confirm("Are you sure you want to delete? This action is irreversible")
    console.log(confam);
    if (confam === true) {
        allCourses.splice(0, allCourses.length)
        showCourses()
        displayCourses.style.display = 'none'
        initialMsg.style.display = 'block'
    }else {
        showCourses()
    }
}

function deleteAny() {
    var checkCourse = Number(prompt("Type the number you want to enter"))
    if (checkCourse <= allCourses.length) {
        console.log(checkCourse);
        var confam = confirm("Are you sure you want to delete? This action is irreversible")
        if (confam === true) {
            allCourses.splice(checkCourse-1,1)
            showCourses()
        }
     }  else {
        alert("Enter a Valid Number")
    }
}

function editCourses() {
    if (numberToDelete.value === '' || newCourse === '') {
        alert ("Fill in empty Spaces")
    } else {
        var checkCourse = Number(numberToDelete.value)
        if (checkCourse <= allCourses.length) {
            allCourses.splice(checkCourse-1,1,newCourse.value)
            showCourses()
        } else {
            alert ("Enter a valid Number")
        }
    }
       
}

// function editAny() {
//     var editCourse = Number(prompt("Type the number you want to edit"))
//     if ((editCourse <= allCourses.length && editCourse > 0) ) {
//         console.log(editCourse);
//         var nameOfNewCourse = prompt("Enter the new course name:");
//         if (nameOfNewCourse === '') {
//             alert("Kindly, enter your Course");
//         } else {
//             allCourses[editCourse - 1] = nameOfNewCourse;
//             showCourses();
//         }
//      } else {
//         alert("Kindly, enter a valid course number.");
//      }
// }


function showCourses() {
    displayCourses.innerHTML = ""
        displayCourses.innerHTML = `
           <thead>
              <tr>
                  <td class="fw-bold text-centre">S/N</td> 
                  <td class="fw-bold text-centre">Course Code</td>
                  <td class="fw-bold text-centre">Course Title</td>
                   <td class="fw-bold text-centre">Instructor</td>
                    <td class="fw-bold text-centre">Actions</td>
              </tr>
            </thead> `
        for( i=0; i < allCourses.length; i++) {
            displayCourses.innerHTML += `
               <thead>
              <tr>
                  <td class="fw-bold text-centre">${i+1}</td> 
                  <td class="fw-bold text-centre">${allCourses[i].courseId}</td>
                  <td class="fw-bold text-centre">${allCourses[i].title}</td>
                  <td class="fw-bold text-centre">${allCourses[i].ins}</td>
                  <td class="text-centre">
                     <button class="btn btn-sm btn-warning"  onclick="getIndex(${i})"  data-bs-toggle="modal" data-bs-target="#exampleModal">Edit</button> 
                     <button class="btn btn-sm btn-danger" onclick="deleteOne(${i})">Delete</button> 
                  </td>
              </tr>
              
            </thead>`
        }
}

