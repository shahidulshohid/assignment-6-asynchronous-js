//create loadCategories
const loadCategories = () => {
  // fetch the data
  fetch(`https://openapi.programming-hero.com/api/peddy/categories`)
    .then((res) => res.json())
    .then((data) => displayCategories(data.categories))
    .catch((error) => console.log(error));
};

//create loadsAllPets
const loadAllPets = () => {
  document.getElementById("spinner").style.display = "block";
  setTimeout(() => {
    fetch(`https://openapi.programming-hero.com/api/peddy/pets`)
      .then((res) => res.json())
      .then((data) => displayAllPets(data.pets))
      .catch((error) => console.log(error));
  }, 2000);
};

//load items according ot loadcategories button
function loadCatagoriesItem(category) {
  fetch(`https://openapi.programming-hero.com/api/peddy/category/${category}`)
    .then((res) => res.json())
    .then((data) => displayAllPets(data.data))
    .catch((error) => console.log(error));
}

//display allVideos
const displayAllPets = (pets) => {
  document.getElementById("spinner").style.display = "none";
  const allPetsContainer = document.getElementById("allPets");
  document.getElementById('allPets').innerHTML = ""

  if(pets.length === 0){
    allPetsContainer.classList.remove("grid")
    allPetsContainer.innerHTML = `
    <div class="m-h-[300px] flex flex-col gap-3 justify-center items-center bg-gray-100 rounded-2xl py-[10%]">
    <img src="images/error.webp"/>
    <h1 class='text-3xl font-bold text-center'>No Information Available</h1>
    <p class='text-center text-sm font-semibold px-[10%]'> It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a</p>
    </div>
    `;
    return;
  }
  else{
    allPetsContainer.classList.add("grid")
  }

  pets.forEach((pet) => {
    const { image, pet_name, breed, date_of_birth, gender, price } = pet;
    const div = document.createElement("div");
    div.innerHTML = `
         <div class='border p-5 rounded-xl'>
         <figure>
              <img
                src=${image}
                alt="Shoes"
              />
            </figure>
            <div class="my-4">
            <h4 class='text-xl font-bold'>
            ${pet_name}
            </h4>
             ${
               breed
                 ? `<div class='flex gap-2 text-lg items-center text-gray-500 my-1'>
            <i class="fa-solid fa-qrcode"></i>
            <p>Breed: ${breed}</p>
            </div>`
                 : `<p class='text-lg text-gray-500 my-1'>Breed: N/A</p>`
             }
            ${
              date_of_birth
                ? `<div class='flex gap-2 text-lg items-center text-gray-500 mb-1'>
            <i class="fa-regular fa-calendar"></i>
            <p>Birth: ${date_of_birth}</p>
            </div>`
                : `<p class='text-lg text-gray-500 my-1'>Breed: N/A</p>`
            }
            ${
              gender
                ? `<div class='flex items-center gap-2 text-lg text-gray-500 mb-1'>
            <i class="fa-solid fa-mercury"></i>
            <p>Gender: ${gender}</p>
            </div>`
                : `Gender: N/A`
            }
           ${
             price
               ? ` <div class='flex items-center gap-2 text-lg text-gray-500 mb-3'>
            <i class="fa-solid fa-dollar-sign"></i>
            <p>Price: ${price}</p>
            </div>`
               : `Price: N/A`
           }
            <hr/>
            <div class='flex items-center justify-between mt-3'>
            <button class='btn bg-transparent border-2 text-lg'><i class="fa-solid fa-thumbs-up text-gray-500"></i></button>
            <button class='btn bg-transparent border-2 text-lg text-teal-900 font-bold'>Adopt</button>
            <button class='btn bg-transparent border-2 text-lg text-teal-900 font-bold'>Details</button>
            </div>
            </div>
         </div>
        `;
    allPetsContainer.appendChild(div);
  });
};

//display button categories
const displayCategories = (categories) => {
  const categoryContainer = document.getElementById("categories");
  categories.forEach((item) => {
    const { category_icon, category } = item;
    const button = document.createElement("button");
    button.classList = "btn border-2 bg-transparent";
    button.innerHTML = `
        <div  onclick="loadCatagoriesItem('${category}')" class='flex gap-2 items-center px-5'>
        <img class='w-8 h-8' src =${category_icon}/>
        <h4 class='text-xl'>${category}</h4>
        </div>
        `;
    categoryContainer.appendChild(button);
  });
};

// call loadCatagories and loadAllPets
loadCategories();
loadAllPets();
