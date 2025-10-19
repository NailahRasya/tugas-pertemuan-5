const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const errorMessage = document.getElementById("errorMessage");
const list = document.getElementById("daftar");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    
    const value = input.value;
    
    if (value.trim() === "") {
        errorMessage.textContent = "Field tidak boleh kosong";
        input.classList.remove("valid");
        input.classList.add("invalid");
        return;
    } else {

        errorMessage.textContent = "";
        input.classList.remove("invalid");
        input.classList.add("valid");
        
        const li = document.createElement("li");
        li.textContent = value;
        
        list.appendChild(li);
        
        input.value = "";
    }
});