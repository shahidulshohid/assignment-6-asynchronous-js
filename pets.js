// commonFunc for shared with some function
const commonFeaturedAdd = () => {
  document.getElementById('allPets').classList.add('border')
  document.getElementById('rightSite').classList.add('border')
  document.getElementById('right-img-container').classList.remove('hidden')
}
const commonFeaturedRemove = () => {
  document.getElementById('allPets').classList.remove('border')
  document.getElementById('rightSite').classList.remove('border')
  document.getElementById('right-img-container').classList.add('hidden')
}
//handle scrollDownBtn
const scrollToSectionBtn = () => {
  const section = document.getElementById("targetPaseByScroll");
  section.scrollIntoView({ behavior: "smooth" });
};

//add the small img at right site by like button
const addImgByLikeBtn = (img) => {
  const rightSiteImgContainer = document.getElementById("right-img-container");
  const imgContainer = document.createElement("div");
  imgContainer.innerHTML = `
  <div class="border-2 p-2 rounded-xl">
  <img class="rounded-xl" src="${img}"/>
  </div>
  `;
  rightSiteImgContainer.appendChild(imgContainer);
};

// add the countDown by adopt button
const countDownHandle = () => {
  document.getElementById("countDown").innerText = 3;
  document.getElementById("showCountDown").showModal();

  const countDownContainer = document.getElementById("countDown");
  let num = 3;
  const intervalId = setInterval(function () {
    num--;
    countDownContainer.innerText = num;
    if (num === 0) {
      clearInterval(intervalId); // Stop the countdown
      document.getElementById("close").click();
    }
  }, 1000);
};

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

//load items according ot load categories button
function loadCatagoriesItem(category) {
  document.getElementById("allPets").innerHTML = "";
  document.getElementById("spinner").style.display = "block";
  //added common function
  commonFeaturedRemove()

  setTimeout(() => {
    fetch(`https://openapi.programming-hero.com/api/peddy/category/${category}`)
      .then((res) => res.json())
      .then((data) => displayAllPets(data.data))
      .catch((error) => console.log(error));
  }, 2000);
}

// load details by id
const loadDetailsByID = (detailsId) => {
  fetch(`https://openapi.programming-hero.com/api/peddy/pet/${detailsId}`)
    .then((res) => res.json())
    .then((data) => displayDetailsById(data.petData))
    .catch((error) => console.log(error));
};

//display details by id
const displayDetailsById = (displayDetails) => {
  const {
    image,
    pet_name,
    breed,
    date_of_birth,
    gender,
    price,
    vaccinated_status,
    pet_details,
  } = displayDetails;
  const detailsContainer = document.getElementById("modal-content");
  detailsContainer.innerHTML = `
  <img class='w-full' src="${image}"/>
  <div class="my-4">
            <h4 class='text-xl font-bold my-2'>
            ${pet_name}
            </h4>
            <div class="grid grid-cols-2">
             ${
               breed
                 ? `<div class='flex gap-2 text-lg items-center text-gray-500 my-1'>
            <i class="fa-solid fa-qrcode"></i>
            <p>Breed: ${breed}</p>
            </div>`
                 : `<div class='flex gap-2 text-lg items-center text-gray-500 my-1'>
                 <i class="fa-solid fa-qrcode"></i>
                 <p>Breed: N/A</p>
                 </div>`
             }
            ${
              date_of_birth
                ? `<div class='flex gap-2 text-lg items-center text-gray-500 mb-1'>
            <i class="fa-regular fa-calendar"></i>
            <p>Birth: ${date_of_birth}</p>
            </div>`
                : `<div class='flex gap-2 text-lg items-center text-gray-500 mb-1'>
                <i class="fa-regular fa-calendar"></i>
                <p>Birth: N/A</p>
                </div>`
            }
            ${
              gender
                ? `<div class='flex items-center gap-2 text-lg text-gray-500 mb-1'>
            <i class="fa-solid fa-mercury"></i>
            <p>Gender: ${gender}</p>
            </div>`
                : `<div class='flex items-center gap-2 text-lg text-gray-500 mb-1'>
                <i class="fa-solid fa-mercury"></i>
                <p>Gender: N/A</p>
                </div>`
            }
             ${
               vaccinated_status
                 ? `<div class='flex items-center gap-2 text-lg text-gray-500 mb-1'>
            <i class="fa-solid fa-mercury"></i>
            <p>vaccinated status: ${vaccinated_status}</p>
            </div>`
                 : `<div class='flex items-center gap-2 text-lg text-gray-500 mb-1'>
                <i class="fa-solid fa-mercury"></i>
                <p>vaccinated status: N/A</p>
                </div>`
             }
           ${
             price
               ? ` <div class='flex items-center gap-2 text-lg text-gray-500 mb-3'>
            <i class="fa-solid fa-dollar-sign"></i>
            <p>Price: ${price}</p>
            </div>`
               : ` <div class='flex items-center gap-2 text-lg text-gray-500 mb-3'>
            <i class="fa-solid fa-dollar-sign"></i>
            <p>Price: N/A</p>
            </div>`
           }
            </div>
            <hr/>
            <h3 class='text-xl font-bold my-3'>Details Information</h3>
            <p class="text-gray-500 text-lg font-semibold">${pet_details}</P>
  `;
  document.getElementById("customModal").showModal();
};

//sorted products by price of descending order
const sortedProductsByPrice = () => {
  document.getElementById("spinner").style.display = "block";
  document.getElementById("allPets").innerHTML = "";
  // added common function 
  commonFeaturedRemove() 
  setTimeout(() => {
    fetch(`https://openapi.programming-hero.com/api/peddy/pets`)
  .then(res => res.json())
  .then(data => displaySortedProducts(data.pets))
  .catch(error => console.log(error))
  }, 2000)
}

//display sorted products by price of descending order
const displaySortedProducts = (sortedProducts) => {
  const sortedDescending = sortedProducts.sort((a, b) => b.price - a.price);
  displayAllPets(sortedDescending)
}

//display allVideos
const displayAllPets = (pets) => {
  document.getElementById("spinner").style.display = "none";
  const allPetsContainer = document.getElementById("allPets");
  document.getElementById("allPets").innerHTML = "";
  // added common function 
  commonFeaturedAdd()

  if (pets.length === 0) {
    allPetsContainer.classList.remove("grid");
    allPetsContainer.innerHTML = `
    <div class="m-h-[300px] flex flex-col gap-3 justify-center items-center bg-gray-100 rounded-2xl py-[10%]">
    <img src="images/error.webp"/>
    <h1 class='text-3xl font-bold text-center'>No Information Available</h1>
    <p class='text-center text-sm font-semibold px-[10%]'> It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a</p>
    </div>
    `;
    return;
  } else {
    allPetsContainer.classList.add("grid");
  }

  pets.forEach((pet) => {
    const { image, pet_name, breed, date_of_birth, gender, price, petId } = pet;
    const div = document.createElement("div");
    div.innerHTML = `
         <div class='border p-3 lg:p-5 rounded-xl'>
         <figure class="h-[200px]">
              <img class="h-full w-full object-cover rounded-xl"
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
                 : `<div class='flex gap-2 text-lg items-center text-gray-500 my-1'>
                 <i class="fa-solid fa-qrcode"></i>
                 <p>Breed: N/A</p>
                 </div>`
             }
            ${
              date_of_birth
                ? `<div class='flex gap-2 text-lg items-center text-gray-500 mb-1'>
            <i class="fa-regular fa-calendar"></i>
            <p>Birth: ${date_of_birth}</p>
            </div>`
                : `<div class='flex gap-2 text-lg items-center text-gray-500 mb-1'>
                <i class="fa-regular fa-calendar"></i>
                <p>Birth: N/A</p>
                </div>`
            }
            ${
              gender
                ? `<div class='flex items-center gap-2 text-lg text-gray-500 mb-1'>
            <i class="fa-solid fa-mercury"></i>
            <p>Gender: ${gender}</p>
            </div>`
                : `<div class='flex items-center gap-2 text-lg text-gray-500 mb-1'>
                <i class="fa-solid fa-mercury"></i>
                <p>Gender: N/A</p>
                </div>`
            }
           ${
             price
               ? ` <div class='flex items-center gap-2 text-lg text-gray-500 mb-3'>
            <i class="fa-solid fa-dollar-sign"></i>
            <p>Price: ${price}</p>
            </div>`
               : ` <div class='flex items-center gap-2 text-lg text-gray-500 mb-3'>
            <i class="fa-solid fa-dollar-sign"></i>
            <p>Price: N/A</p>
            </div>`
           }
            <hr/>
            <div class='flex items-center justify-between mt-3'>
            <button onclick="addImgByLikeBtn('${image}')" class='btn bg-transparent border-2 text-lg hover:bg-teal-800'><i class="fa-solid fa-thumbs-up text-gray-500 hover:md:text-white"></i></button>
            <button onclick="countDownHandle()" class='btn bg-transparent border-2 text-lg text-teal-900 font-extrabold hover:bg-teal-800 hover:text-white'>Adopt</button>
            <button onclick="loadDetailsByID(${petId})" class='btn bg-transparent border-2 text-lg text-teal-900 font-extrabold hover:bg-teal-800 hover:text-white'>Details</button>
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
    button.classList = "btn border-2 hover:rounded-full bg-transparent";
    button.innerHTML = `
        <div onclick="loadCatagoriesItem('${category}')" class='flex gap-2 items-center px-5'>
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
