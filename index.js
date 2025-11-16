

const input = document.querySelector(".input");
const addBtn = document.querySelector(".adder");
const works = document.querySelector(".works");

addBtn.onclick = function () {
    let work = input.value.trim();
    if (work === "") {
        alert("Iltimos, bajarishingiz kerak bo'lgan ishni yozing!");
        return;
    }

    const ish = document.createElement("div");
    ish.classList.add("ish");

    const workPanel = document.createElement("div");
    workPanel.classList.add("workPanel");

    const btn1 = document.createElement("button");
    btn1.classList.add("btn1");

    const p = document.createElement("p");
    p.textContent = work;

    const btn2 = document.createElement("button");
    btn2.classList.add("btn2");
    btn2.textContent = "❌";

    workPanel.appendChild(btn1);
    workPanel.appendChild(p);
    ish.appendChild(workPanel);
    ish.appendChild(btn2);
    works.appendChild(ish);

    input.value = ""

    btn1.onclick = function(){
        if (btn1.textContent === "✔️") {
            btn1.textContent = ""
        } else {
            btn1.textContent = "✔️"
        }
    }

    btn2.onclick = function () {
        ish.remove()
    }

};

console.log("missiya bajtildi")