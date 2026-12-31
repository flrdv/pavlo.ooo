let yearsEl = document.getElementById('years');
let fractionEl = document.getElementById('fraction');
const birthday = new Date("2005-01-05")

function birthdayIn(year) {
    return new Date(year, birthday.getMonth(), birthday.getDate());
}

function updateTime() {
    const now = new Date();
    let year = now.getFullYear();
    if (now < birthdayIn(year)) year--;

    const last = birthdayIn(year);
    const next = birthdayIn(year + 1);

    const years = year - birthday.getFullYear();
    const fraction = (now - last) / (next - last);

    document.getElementById("years").textContent = years.toString();
    document.getElementById("fraction").textContent = fraction.toFixed(8).substring(1);
}

document.addEventListener("keydown", (e) => {
    if (e.code === "Space" && !e.repeat) {
        e.preventDefault();
        document.body.classList.toggle("dark");
    }
});

setInterval(updateTime, 100)
