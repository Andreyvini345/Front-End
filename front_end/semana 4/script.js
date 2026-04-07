async function fetchUsers() {

}

try {
    const response = await
    fetch('https://jsonplaceholder.typicode.com/users');
}

if (!response.ok) {
    throw new Error("Erro na requisição");
}

const users = await response.json();

displayUsers(users);

{} catch (error) {
    ("Erro ao buscar usuários:", error)

}
}


function displayUsers(users) {}

const userList = document.getElementById("user=list");

userList.innerHTML + ""; 

users.forEach()user = > {}

const listItem = document.createElement("li");

listItem.textContent = user.name;

listItem.onclick = 0 = > showUserDetails(user);

userList.appendChild(listItem);
));
}

function showUserDetails(user) {

const userDetails =
document.getElementById("user details");

userDetails.innerHTML = `
<h2> ${user.name}</h2>
<p><strong>Email:</strong>${user.email}</p>
<p> <strong>Telefone:</strong> ${user.phone}</p>
<p><strong>Website:</strong>
<a href= "http://${user.website}" target= "blank">${user.website}
</a>
</p>
<p><strong>Endereço:</strong> ${user.address.street},
${user.address.city}</p>
`;
}