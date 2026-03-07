function renderUserInput(input) {

  const element = document.getElementById("output");

  // ❌ XSS VULNERABILITY
  element.innerHTML = input;

}

module.exports = renderUserInput;