document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("orderForm");
  const resultDiv = document.getElementById("orderResult");

  // Clear a specific error message
  function clearError(id) {
    document.getElementById("err-" + id).textContent = "";
  }

  // Set a specific error message
  function setError(id, message) {
    document.getElementById("err-" + id).textContent = message;
  }

  // Clear all error messages
  function clearAllErrors() {
    document.querySelectorAll(".error").forEach(function (el) {
      el.textContent = "";
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    clearAllErrors();

    let isValid = true;

    // 1. Full Name
    const fullName = document.getElementById("fullName").value.trim();
    if (fullName === "") {
      setError("fullName", "Name cannot be empty.");
      isValid = false;
    }

    // 2. Email
    const email = document.getElementById("email").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
      setError("email", "Email cannot be empty.");
      isValid = false;
    } else if (!emailPattern.test(email)) {
      setError("email", "Please enter a valid email address.");
      isValid = false;
    }

    // 3. Phone Number
    const phone = document.getElementById("phone").value.trim();
    if (phone === "") {
      setError("phone", "Phone number cannot be empty.");
      isValid = false;
    }

    // 4. Student ID
    const studentId = document.getElementById("studentId").value.trim();
    if (studentId === "") {
      setError("studentId", "Student ID cannot be empty.");
      isValid = false;
    }

    // 5. Gender
    const genderInput = document.querySelector('input[name="gender"]:checked');
    if (!genderInput) {
      setError("gender", "Please select your gender.");
      isValid = false;
    }

    // 6. Department
    const department = document.getElementById("department").value;
    if (department === "") {
      setError("department", "Please select a department.");
      isValid = false;
    }

    // 7. Food Items
    const foodCheckboxes = document.querySelectorAll('input[name="food"]:checked');
    if (foodCheckboxes.length === 0) {
      setError("food", "Please select at least one food item.");
      isValid = false;
    }

    // 8. Quantity
    const quantityField = document.getElementById("quantity");
    const quantity = parseInt(quantityField.value, 10);
    if (!quantityField.value || isNaN(quantity) || quantity <= 0) {
      setError("quantity", "Quantity must be greater than 0.");
      isValid = false;
    }

    // 9. Special Instructions - optional, no validation needed
    const instructions = document.getElementById("instructions").value.trim();

    if (!isValid) {
      resultDiv.classList.add("hidden");
      return;
    }

    // Calculate total bill
    let itemsTotal = 0;
    let itemsListHTML = "";
    foodCheckboxes.forEach(function (checkbox) {
      const price = parseFloat(checkbox.getAttribute("data-price"));
      itemsTotal += price;
      itemsListHTML += "<li>" + checkbox.value + " - $" + price + "</li>";
    });

    const totalBill = itemsTotal * quantity;

    // Build the confirmation output using DOM manipulation
    resultDiv.innerHTML =
      "<h2> Order placed successfully!</h2>" +
      "<p><strong>Customer Name:</strong> " + fullName + "</p>" +
      "<p><strong>Student ID:</strong> " + studentId + "</p>" +
      "<p><strong>Department:</strong> " + department + "</p>" +
      "<p><strong>Selected Items:</strong></p>" +
      "<ul>" + itemsListHTML + "</ul>" +
      "<p><strong>Quantity:</strong> " + quantity + "</p>" +
      (instructions !== "" ? "<p><strong>Special Instructions:</strong> " + instructions + "</p>" : "") +
      "<p class=\"total\">Total Bill: $" + totalBill.toFixed(2).replace(/\.00$/, "") + "</p>";

    resultDiv.classList.remove("hidden");
    resultDiv.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});
