const userSettingBtn = document.querySelector('.inputUserName button');
const userName = document.querySelector('.inputUserName input');

const inputUserName = document.querySelector(".usersetting");
const greetings = document.querySelector(".greetings");
const toDos = document.querySelector(".toDos");

const savedUserName = localStorage.getItem("userName");

userSettingBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (userName.value === "") {
        userName.classList.add("error");
    } else {
        userName.classList.remove("error");
        const userNameValue = userName.value;

        localStorage.setItem("userName", userNameValue);

        showUserName(localStorage.getItem("userName"));
    }
});

const showUserName = (e) => {
    if (e) {
        inputUserName.classList.add("hide");
        greetings.classList.remove("hide");
        toDos.classList.remove("hide");
        greetings.querySelector(".userName").textContent = e;
    }
};

showUserName(savedUserName);
