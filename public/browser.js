console.log("browser js ishladi");

 function itemTemplate(item) {
    return `<li class="list-group-item list-group-item-info d-flex align-items-center justify-content-between">
            <span class="item-text">${item.reja}</span>
            <div>
              <button data-id="${item._id}" class="edit-me btn btn-secondary btn-sm mr-1">
                Edit
              </button>
              <button style="background-color: red;" data-id="${item._id}" class="delete-me btn btn-danger btn-sm">Delete</button>
            </div>
          </li>`;
 }

let createField = document.getElementById("create-field");

document.getElementById("create-form").addEventListener("submit", function(e) {
    e.preventDefault();

    axios
    .post("/create-item", {reja: createField.value})
    .then((response) => {
        document.getElementById("item-list").insertAdjacentHTML("beforeend", itemTemplate(response.data))
        createField.value = "";
        createField.focus();
        console.log("axios ishlayapti");
    })
    .catch((err) =>{
        console.log("please, try again");
    })

});

document.addEventListener("click", function(e){
  // delete operation
  console.log(e.target)

  if(e.target.classList.contains("delete-me")){
    // alert("pressed 'Delete' button");          // button ishlayotganini tekshirish uchun
    if(confirm("Sure to delete?")) {
      axios
      .post("/delete-item", {id: e.target.getAttribute("data-id")})
      .then((response) => {
        console.log(response.data);
        e.target.parentElement.parentElement.remove();
      })
      .catch((err) => {
        console.log("please, try again");
      });
    }
  }
  //edit operation
  if(e.target.classList.contains("edit-me")) {
     alert("pressed 'Edit' button");              // button ishlayotganini tekshirish uchun
  }
});





console.log("browserjs to'liq ishlayapti");