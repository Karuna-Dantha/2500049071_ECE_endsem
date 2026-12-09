
let contacts = [];

function addContact() {

    let name = document.getElementById("name").value;
    let address = document.getElementById("address").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    if (name === "" || address === "" ||
        email === "" || phone === "") {

        alert("Please fill all fields");
        return;
    }

    let contact = {
        name: name,
        address: address,
        email: email,
        phone: phone
    };

    contacts.push(contact);

    displayContacts(contacts);

    document.getElementById("name").value = "";
    document.getElementById("address").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
}

function displayContacts(list) {

    let output = "";

    if (list.length === 0) {
        output = "<p>No contacts found</p>";
    }

    list.forEach(function(contact) {

        output += `
            <div class="contact">

                <h3>${contact.name}</h3>

                <p>Address: ${contact.address}</p>

                <p>Email: ${contact.email}</p>

                <p>Phone: ${contact.phone}</p>

            </div>
        `;
    });

    document.getElementById("contactList").innerHTML = output;
}

function searchContact() {

    let search = document.getElementById("search")
    .value.toLowerCase();

    let filtered = contacts.filter(function(contact) {

        return contact.name.toLowerCase().includes(search) ||
               contact.email.toLowerCase().includes(search) ||
               contact.phone.includes(search) ||
               contact.address.toLowerCase().includes(search);

    });

    displayContacts(filtered);
}