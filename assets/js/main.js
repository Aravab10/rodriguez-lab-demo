
function handleFormSubmit(e){
  e.preventDefault();
  document.getElementById('formAlert').classList.remove('d-none');
  e.target.reset();
}
