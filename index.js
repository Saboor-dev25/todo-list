var userinput = document.getElementById("task_added");
var submit_btn = document.getElementById('add_btn')
var task_list = document.getElementById('tasks_list')

console.log(userinput, ">>>>>", submit_btn, "...", task_list)


userinput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    submit_btn.click(); // trigger same logic as button  when enter is pressed same click is initialised by enter
  }
});



submit_btn.addEventListener('click', function () {

    
    var task = userinput.value.trim();  // assigning input value to task and reading it
    console.log(task)                 


    if (task === "") {
        alert("Enter a valid value")    //Validating the input
        return
    }



    var li = document.createElement('li')    //craetig a li and appending value of task in it
    li.textContent = task                  
    task_list.append(li)


    var done_btn = document.createElement('button')     //creating a done btton alongside with li
    done_btn.textContent = 'done'

    done_btn.addEventListener('click', function () {
        li.style.textDecoration = "line-through";

        done_btn.textContent = 'undo'                       //adding linethrough on task if done and undoing it as well

        done_btn.addEventListener('click', function () {
            li.style.textDecoration = 'none';

        })
    });



    var delete_btn = document.createElement('button')
    delete_btn.textContent = 'Delete'

    delete_btn.addEventListener('click', function () {      //adding delete button and removing li if clicked
        li.remove()
    });


    li.append(done_btn)        //appending done and delete btn in li
    li.append(delete_btn)


    userinput.inputvalue = ""   //Emptying the input value

}
)


// function create_del_btn(){
//     var delete_btn = document.createElement("button")
//     delete_btn.textContent = 'Delete'
// }

// function create_done_btn(){
//     var done_btn = document.createElement("button")
//     done_btn.textContent = 'Done'
// }

// function add_task(userinput){

//     var task = userinput.value.trim
// }


