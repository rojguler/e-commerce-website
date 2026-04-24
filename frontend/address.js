// Address Book Data
let addressBook = [];

// Open the form to add a new address
function openAddressForm() {
  document.getElementById("addressFormContainer").style.display = "block";
}

// Close the form
function closeAddressForm() {
  document.getElementById("addressFormContainer").style.display = "none";
  document.getElementById("addressForm").reset();
}

// Add a new address
function addNewAddress(event) {
  event.preventDefault();

  // Get form values
  const addressType = document.getElementById("addressType").value;
  const recipientName = document.getElementById("recipientName").value;
  const address = document.getElementById("address").value;
  const phoneNumber = document.getElementById("phoneNumber").value;

  // Create a new address object
  const newAddress = {
    id: Date.now(),
    addressType,
    recipientName,
    address,
    phoneNumber,
  };

  // Add the new address to the address book
  addressBook.push(newAddress);

  // Update the table
  updateAddressTable();

  // Close the form
  closeAddressForm();
}

// Update the address table
function updateAddressTable() {
  const addressTableBody = document.querySelector("#addressTable tbody");
  addressTableBody.innerHTML = "";

  addressBook.forEach((entry) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${entry.addressType}</td>
      <td>${entry.recipientName}</td>
      <td>${entry.address}</td>
      <td>${entry.phoneNumber}</td>
      <td>
        <button class="btn btn-warning btn-sm" onclick="editAddress(${entry.id})">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deleteAddress(${entry.id})">Delete</button>
      </td>
    `;

    addressTableBody.appendChild(row);
  });
}

// Delete an address
function deleteAddress(id) {
  addressBook = addressBook.filter((entry) => entry.id !== id);
  updateAddressTable();
}

// Edit an address
function editAddress(id) {
  const entry = addressBook.find((entry) => entry.id === id);
  if (!entry) return;

  document.getElementById("addressType").value = entry.addressType;
  document.getElementById("recipientName").value = entry.recipientName;
  document.getElementById("address").value = entry.address;
  document.getElementById("phoneNumber").value = entry.phoneNumber;

  // Remove the old entry and open the form
  addressBook = addressBook.filter((entry) => entry.id !== id);
  openAddressForm();
}
