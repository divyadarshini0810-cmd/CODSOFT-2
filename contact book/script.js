let contactList = document.getElementById("contactList");

function addContact() {
    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let email = document.getElementById("email").value;

    if (name === "" || phone === "" || email === "") {
        alert("Please fill all fields");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = `
        <strong>${name}</strong><br>
        📞 ${phone}<br>
        📧 ${email}
        <span class="delete" onclick="deleteContact(this)">❌</span>
    `;

    contactList.appendChild(li);

    // clear inputs
    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("email").value = "";
}

function deleteContact(element) {
    element.parentElement.remove();
}