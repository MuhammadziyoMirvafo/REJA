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
    //  alert("pressed 'Edit' button");              // button ishlayotganini tekshirish uchun
    let userInput = prompt(
      "Make changes!",
      e.target.parentElement.parentElement.querySelector(".item-text").textContent
    );
    if(userInput) {
    // console.log(userInput); // buni vazifasi yangi kiritilgan textni consoleda chiqarish.
      axios.post("/edit-item", {
        id: e.target.getAttribute("data-id"),
        new_input: userInput,                   // id: va new_input degan qator => req.body. axios: user kiritgan yangi matnni new_input degan qutiga solib severga yubordi.
      }).then((response) => {
        console.log(response.data);
        e.target.parentElement.parentElement.querySelector(
          ".item-text"               
        ).textContent = userInput;   
      })
  .catch((err) => {
      console.log("please, try again");
      alert("Something went wrong. Please, try again");   // thenni ichida biror xato bo'lsa yoki server bilan bog'liq xato bo'lsa alert frontda chiqadi.
    });
    }
  }
});

document.getElementById("clean-all").addEventListener("click", function() {
  axios.post("/delete-all",  {delete_all: true}).then(response => {
    console.log("hammasi o'chsin:",response.data)    // response serverdan kelyapti, "data" ni axios yaratayapti.
    console.log(response.data);
      /* 
              Jarayon
        Server yuboradi:
        js
        res.json({ natija: "all plans deleted" });
        Brauzerdagi axios buni qabul qilib, o'zi obyektga o'raydi:
        js
        response = {
          data: { natija: "all plans deleted" },   // serverning javobi shu yerga solinadi
          status: 200,
          headers: {...},
          ...
        }
        Shu obyekt .then ga response nomi bilan beriladi.
      */
    alert(response.data.natija); 
    document.location.reload();
  }) 
});




console.log("browserjs to'liq ishlayapti");