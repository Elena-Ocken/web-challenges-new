console.clear();

const form = document.querySelector('[data-js="form"]');

form.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log(event.target.elements.firstName.value);
  console.log(event.target.elements.lastName.value);
  console.log(event.target.elements.age.value);
  console.log(event.target.elements.email.value);
  console.log(event.target.elements.complaint.value);
  console.log(event.target.elements.details.value);
  console.log(event.target.elements.badness.value);
  console.log(event.target.elements.orderDate.value);
  console.log(event.target.elements.tos.checked);
  event.target.reset();
  event.target.elements.firstName.focus();
});
