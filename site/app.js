const services = [
  {
    name: "Employee Portal",
    status: "Operational",
    update: "Sign-in and navigation are working normally."
  },
  {
    name: "Payments API",
    status: "Degraded",
    update: "Payment confirmations may take longer than usual."
  },
  {
    name: "Notification Service",
    status: "Outage",
    update: "Email notifications are temporarily unavailable."
  }
];

const serviceList = document.getElementById("service-list");
const statusFilter = document.getElementById("status-filter");
const emptyState = document.getElementById("empty-state");

function updateCounts() {
  const statuses = ["Operational", "Degraded", "Outage"];

  statuses.forEach(status => {
    const count = services.filter(
      service => service.status === status
    ).length;

    document.getElementById(
      status.toLowerCase() + "-count"
    ).textContent = count;
  });
}

function displayServices(filter = "All") {
  serviceList.innerHTML = "";

  const filteredServices = services.filter(service =>
    filter === "All" || service.status === filter
  );

  emptyState.hidden = filteredServices.length !== 0;

  filteredServices.forEach(service => {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = service.name;

    const statusCell = document.createElement("td");
    const badge = document.createElement("span");

    badge.className =
      "badge " + service.status.toLowerCase();

    badge.textContent = service.status;
    statusCell.appendChild(badge);

    const updateCell = document.createElement("td");
    updateCell.textContent = service.update;

    row.append(nameCell, statusCell, updateCell);
    serviceList.appendChild(row);
  });
}

statusFilter.addEventListener("change", function () {
  displayServices(this.value);
});

const form = document.getElementById("incident-form");
const serviceInput = document.getElementById("service");
const summaryInput = document.getElementById("summary");

const serviceError = document.getElementById("service-error");
const summaryError = document.getElementById("summary-error");
const formMessage = document.getElementById("form-message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  serviceError.textContent = "";
  summaryError.textContent = "";
  formMessage.textContent = "";

  const selectedService = serviceInput.value;
  const summary = summaryInput.value.trim();

  let valid = true;

  const validServices = services.map(service => service.name);

  if (!validServices.includes(selectedService)) {
    serviceError.textContent = "Please select a valid service.";
    valid = false;
  }

  if (summary.length < 10 || summary.length > 120) {
    summaryError.textContent =
      "Summary must contain 10–120 characters.";
    valid = false;
  }

  if (!valid) {
    return;
  }

  formMessage.textContent =
    "Demo report accepted for " + selectedService;
});

updateCounts();
displayServices();