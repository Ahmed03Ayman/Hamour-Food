var rowBody = document.getElementById("rowBody");
var btns = document.querySelectorAll(".nav-link");
var loading = document.getElementById("loading");
async function getMeals(mealName = 'pizza') {
    try {
        loading.classList.remove("d-none");
        var data = await fetch(`https://forkify-api.jonas.io/api/v2/recipes?search=${mealName}`);
        var results = await data.json();
        var meals = results.data.recipes;
        display(meals);
    } catch (error) {
        console.error("Error fetching data:", error);
    } finally {
        loading.classList.add("d-none");
    }
}
getMeals();
function display(arr) {
    var box = ``;
    for (var i = 0; i < arr.length; i++) {
        box += `
        <div class="col-md-3">
            <div class="card h-100 shadow-sm border-0 rounded-3 overflow-hidden">
                <img src="${arr[i].image_url}" class="card-img-top" alt="${arr[i].title}" style="height: 220px; object-fit: cover;">
                <div class="card-body d-flex flex-column text-center">
                    <h6 class="card-title text-truncate mb-3" title="${arr[i].title}">${arr[i].title}</h6>
                    <a href="${arr[i].source_url}" target="_blank" class="btn btn-warning text-dark fw-bold mt-auto w-100 rounded-pill">View Recipe</a>
                </div>
            </div>
        </div>`;
    }
    rowBody.innerHTML = box;
}
for (var i = 0; i < btns.length; i++) {
    btns[i].addEventListener("click", function (e) {
        var selectedMeal = e.target.innerHTML.trim().toLowerCase();
        getMeals(selectedMeal);
    });
}