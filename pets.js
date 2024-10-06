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
    document.getElementById('spinner').style.display = 'block'
  setTimeout(() => {
    fetch(`https://openapi.programming-hero.com/api/peddy/pets`)
      .then((res) => res.json())
      .then((data) => displayAllPets(data.pets))
      .catch((error) => console.log(error));
  }, 2000);
};

//display allVideos
const displayAllPets = (pets) => {
    document.getElementById('spinner').style.display = 'none'
  const allPetsContainer = document.getElementById("allPets");
  pets.forEach((pet) => {
    const {image, pet_name, breed, date_of_birth, gender, price} = pet;
    console.log(pet);
    const div = document.createElement("div");
    div.innerHTML = `
         <div class='border p-5 rounded-xl'>
         <figure>
              <img
                src=${image}
                alt="Shoes"
              />
            </figure>
            <div class="">
            <h4 class='text-xl font-bold'>
            ${pet_name}
            </h4>
            <div class='flex gap-2 text-lg text-gray-500'>
            <img class='w-5 h-5' src='https://img.icons8.com/?size=160&id=PSz2ZrN9jeYy&format=png'/>
            <p>Breed: ${breed}</p>
            </div>
            <div class='flex gap-2 text-lg text-gray-500'>
            <img class='w-5 h-5' src='https://img.icons8.com/?size=160&id=PSz2ZrN9jeYy&format=png'/>
            <p>Birth: ${date_of_birth}</p>
            </div>
            <div class='flex gap-2 text-lg text-gray-500'>
            <i class="fa-solid fa-mercury"></i>
            <p>Gender: ${gender}</p>
            </div>
            <div></div>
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
    const button = document.createElement("button");
    button.classList = "btn border-2 bg-transparent hover:rounded-full";
    button.innerHTML = `
        <div class='flex gap-2 items-center px-5'>
        <img class='w-8 h-8' src =${item.category_icon}/>
        <h4 class='text-xl'>${item.category}</h4>
        </div>
        `;
    categoryContainer.appendChild(button);
  });
};

// call loadCatagories and loadAllPets
loadCategories();
loadAllPets();
