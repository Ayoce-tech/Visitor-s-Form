const form = document.getElementById("visitorForm");
const list = document.getElementById("visitorList");
const counter = document.getElementById("count"); // fixed: getElementByid -> getElementById
const state = [];

function updateCounter(){
    counter.textContent = state.length;
}

form.addEventListener("submit", function(event){
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const department = document.getElementById("department").value;
    const visitor = {
        id: Date.now(),
        name,
        department
    };
    state.push(visitor);
    const li = document.createElement("li");
    li.textContent = `${visitor.name} - ${visitor.department}`; // fixed: added backticks for template literal
    list.appendChild(li);
    updateCounter(); // fixed: match function name casing
    form.reset();
});