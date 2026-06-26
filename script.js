// Create an empty array to hold all contacts
let contactBook = [];

// Function to add a new contact
function addContact(name, phone, email) {
  let newContact = {
    name: name,
    phone: phone,
    email: email
  };

  contactBook.push(newContact);
}

// Function to search for a contact by name 
function searchContact(name) {
  let contactIsFound = false;
  let matchedContact = "Contact not found";

  for (let i = 0; i < contactBook.length; i++) {
    if (contactBook[i].name === name) {
      matchedContact= contactBook[i];
      contactIsFound = true;
    } else {
      // not a match, keep looping
    }
  }

  if (contactIsFound) {
    return matchedContact;
  } else {
    return result; // still "Contact not found"
  }
}

// Function to list all contacts in alphabetical order
function listContacts() {
  contactBook.sort(function (a, b) {
    if (a.name < b.name) {
      return -1;
    } else {
      return 1;
    }
  });

  for (let i = 0; i < contactBook.length; i++) {
    console.log(contactBook[i].name + " - " + contactBook[i].phone + " - " + contactBook[i].email);
  }
}

//  Testing the functions

addContact("Mirabel Agu", "08012345678", "mimiaguu3@gmail.com");
addContact("Amaka Nnosiri", "08087654321", "amaka40@gmail.com");
addContact("Tessa Ezeiruka", "08023456789", "tessa1@gmail.com");
addContact("Oluchi Nnanna", "08098765432", "oluchi@gmail.com");
addContact("Tobit Ndife", "08034567890", "tobinotfound@gmail.com");

console.log("All Contacts (A-Z):");
listContacts();

console.log("Searching for Mirabel Agu:");
console.log(searchContact("Mirabel Agu"));
