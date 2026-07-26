const API_URL = "http://localhost:3000/api/collections";
let editingId = null;
let allCollections = [];
let currentPage = 1;
const rowsPerPage = 10;

function showToast(message, type = "success") {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.className = "";

    if(type === "error"){

        toast.classList.add("error");

    }

    if(type === "warning"){

        toast.classList.add("warning");

    }

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}


async function loadCollections() {

    const loader = document.getElementById("loader");
loader.style.display = "block";

    try {

        const response = await fetch(API_URL);

        const collections = await response.json();

        allCollections = collections;

        updateDashboard(collections);

        filterCollections(false);

        loader.style.display = "none";

    } catch (error) {

    loader.style.display = "none";

    console.error(error);

    showToast("Unable to load collections.", "error");

}

}
function updateDashboard(collections) {

    // Total unique farmers
    const totalFarmers = new Set(
        collections.map(c => c.member_id)
    ).size;

    // Total collection amount
    const totalCollection = collections.reduce(

        (sum, collection) =>

            sum + (Number(collection.amount) || 0),

        0

    );

    // Pending payments
    const pendingPayments = collections.filter(

        collection => collection.payment_status === "Pending"

    ).length;

    // Update cards

    document.getElementById("totalFarmers").textContent =
        totalFarmers;

    document.getElementById("totalCollection").textContent =
        `₹${totalCollection.toLocaleString("en-IN")}`;

    document.getElementById("pendingPayments").textContent =
        pendingPayments;

}

function displayCollections(collections) {

    const startIndex = (currentPage - 1) * rowsPerPage;
const endIndex = startIndex + rowsPerPage;

const paginatedCollections = collections.slice(startIndex, endIndex);
const totalPages = Math.max(
    1,
    Math.ceil(collections.length / rowsPerPage)
);

if (currentPage > totalPages) {
    currentPage = totalPages;
}

    const tableBody = document.getElementById("tableBody");

    tableBody.innerHTML = "";

    paginatedCollections.forEach(collection => {

        tableBody.innerHTML += `

            <tr>

                <td>${collection.entry_id}</td>

                <td>${collection.member_name}</td>

                <td>${collection.produce}</td>

                <td>${collection.quantity_kg ?? "-"}</td>

                <td>₹${collection.rate}</td>

                <td>₹${collection.amount ?? "-"}</td>

                <td>
    <span class="status ${collection.payment_status.toLowerCase()}">
        ${collection.payment_status}
    </span>
</td>

                <td>

    <div class="action-buttons">

        <button
            class="edit-btn"
            onclick="editCollection(${collection.entry_id})">
             Edit
        </button>

        <button
            class="delete-btn"
            onclick="deleteCollection(${collection.entry_id})">
             Delete
        </button>

    </div>

</td>

            </tr>

        `;

    });
    updatePagination(collections);

}

async function addCollection(event) {

    event.preventDefault();

    const data = {

        member_id: document.getElementById("member_id").value,

        produce: document.getElementById("produce").value,

        quantity_kg: Number(document.getElementById("quantity_kg").value),

        rate: Number(document.getElementById("rate").value),

        date: document.getElementById("date").value,

        payment_status: document.getElementById("payment_status").value

    };

    try {

        const url = editingId
    ? `${API_URL}/${editingId}`
    : API_URL;

const method = editingId
    ? "PUT"
    : "POST";

const response = await fetch(url, {

    method,

    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify(data)

});

        const result = await response.json();

        showToast(result.message);

        editingId = null;

document.querySelector("#collectionForm button")
.textContent = "Add Collection"; 

        document.getElementById("collectionForm").reset();

        loadCollections();

    }

    catch (error) {

        console.error(error);

        showToast("Something went wrong!", "error");

    }

}

async function deleteCollection(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this collection?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        showToast(result.message);

        loadCollections();

    } catch (error) {

        console.error(error);

        showToast("Unable to delete collection.", "error");

    }

}

function getFilteredCollections() {

    const searchText = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    const status = document
        .getElementById("statusFilter")
        .value;

    return allCollections.filter(collection => {

        const matchesSearch =

            collection.member_name
                .toLowerCase()
                .includes(searchText)

            ||

            collection.produce
                .toLowerCase()
                .includes(searchText);

        const matchesStatus =

            status === "All"

            ||

            collection.payment_status === status;

        return matchesSearch && matchesStatus;

    });

}

function filterCollections(resetPage = true) {

    // Reset to first page only when searching/filtering
    if (resetPage) {
        currentPage = 1;
    }

    const filteredCollections = getFilteredCollections();

    displayCollections(filteredCollections);

}

async function editCollection(id) {

    try {

        const response = await fetch(`${API_URL}/${id}`);

        const collection = await response.json();

        editingId = id;

        document.getElementById("member_id").value = collection.member_id;

        document.getElementById("produce").value = collection.produce;

        document.getElementById("quantity_kg").value = collection.quantity_kg;

        document.getElementById("rate").value = collection.rate;

        document.getElementById("date").value =
            collection.date.split("T")[0];

        document.getElementById("payment_status").value =
            collection.payment_status;

        document.querySelector("#collectionForm button")
            .textContent = "Update Collection";

    }

    catch (error) {

        console.error(error);

        showToast("Unable to load collection.", "error");

    }

}

function updatePagination(collections) {

    const totalPages = Math.max(
    1,
    Math.ceil(collections.length / rowsPerPage)
);

    document.getElementById("pageInfo").textContent =
    `Page ${currentPage} of ${totalPages}`;

    document.getElementById("prevBtn").disabled =
        currentPage === 1;

    document.getElementById("nextBtn").disabled =
        currentPage === totalPages || totalPages === 0;

}



loadCollections();

document
    .getElementById("collectionForm")
    .addEventListener("submit", addCollection);

document
    .getElementById("searchInput")
    .addEventListener("input", () => filterCollections());

document
    .getElementById("statusFilter")
    .addEventListener("change", () => filterCollections());

document.getElementById("prevBtn").addEventListener("click", () => {

    if (currentPage > 1) {

        currentPage--;

        filterCollections(false);

    }

});

document.getElementById("nextBtn").addEventListener("click", () => {

    const totalPages = Math.ceil(
        getFilteredCollections().length / rowsPerPage
    );

    if (currentPage < totalPages) {

        currentPage++;

        filterCollections(false);

    }

});

const themeButton = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("theme");

if(savedTheme === "dark"){

    document.body.classList.add("dark");

    themeButton.textContent = "Light Mode";

}

themeButton.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        themeButton.textContent = "Light Mode";

    }

    else{

        localStorage.setItem("theme","light");

        themeButton.textContent = "Dark Mode";

    }

});