var userInput = document.getElementById("userInput");
var searchInput = document.getElementById("searchInput");
var homeContent = document.getElementById("homeContent");

var allItems = [];

if(localStorage.getItem("allTasks")){
    allItems = JSON.parse(localStorage.getItem("allTasks"));
    displayItems();
}

function addItem(){

    if(userInput.value.trim() === ""){
        alert("Please write a task first!");
        return;
    }

    allItems.push(userInput.value);

    localStorage.setItem("allTasks", JSON.stringify(allItems));

    userInput.value = "";

    displayItems();
}

userInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        addItem();
    }
});

function displayItems(){

    if(allItems.length === 0){
        homeContent.innerHTML = `
        <h4 class="text-center mt-5">No tasks yet 👀</h4>`;
        updateCounter();
        return;
    }

    var cartona = ``;

    for(var item = 0; item < allItems.length; item++){

        cartona += `
        <div class="home-item mb-2 rounded-pill text-dark mx-auto d-flex justify-content-between align-items-center">
        <p class="m-0 p-0">Content: ${allItems[item]}</p>
        <i onclick="deleteItem(${item})" class="fa-solid fa-trash"></i>
        </div>`;
    }

    homeContent.innerHTML = cartona;
    updateCounter();
}

function deleteItem(ind){

    var confirmDelete = confirm("Are you sure you want to delete this task?");

    if(confirmDelete){
        allItems.splice(ind,1);
        localStorage.setItem("allTasks", JSON.stringify(allItems));
        displayItems();
    }
}

function clearAll(){
    if(confirm("Delete all tasks?")){
        localStorage.removeItem("allTasks");
        allItems = [];
        displayItems();
    }
}

function updateCounter(){
    document.getElementById("tasksCount").innerHTML =
    `Total Tasks: ${allItems.length}`;
}

searchInput.addEventListener("input", function(event){
    searchItems(event.target.value);
});

function searchItems(term){

    var cartona = ``;

    for(var item = 0; item < allItems.length; item++){

        if(allItems[item].toLowerCase().includes(term.toLowerCase())){

            var highlighted = allItems[item].replace(
                term,
                `<span style="color:yellow">${term}</span>`
            );

            cartona += `
            <div class="home-item mb-2 rounded-pill text-dark mx-auto d-flex justify-content-between align-items-center">
            <p class="m-0 p-0">Content: ${highlighted}</p>
            <i onclick="deleteItem(${item})" class="fa-solid fa-trash"></i>
            </div>`;
        }
    }

    homeContent.innerHTML = cartona;
}