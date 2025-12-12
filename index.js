let count=0;

const newtask=document.body.querySelector("#task");
const btnadd=document.body.querySelector("#btnadd");
btnadd.addEventListener("click",addtask);

function addtask(){
    if(newtask.value==""){
        alert("write a task first!");
    }
    else{
        count++;
        const HEA5=document.body.querySelector("h5");
        if(HEA5){
            HEA5.textContent="";
        }
        const task=document.createElement("li");
        document.body.querySelector("#UL1").appendChild(task);
        task.innerText=newtask.value;
        newtask.value="";
        const btndone=document.createElement("button");
        task.appendChild(btndone);
        btndone.innerText="done";
        btndone.addEventListener("click",()=>{ return task.classList.add("done");  });
        const btndelete=document.createElement("button");
        task.appendChild(btndelete);
        btndelete.innerText="delete";
        btndelete.addEventListener("click",supp);
        function supp(){ 
            count--;
            if(count==0){
                HEA5.textContent="No tasks yet.";
            }
            return task.remove()  
        }
    }
}