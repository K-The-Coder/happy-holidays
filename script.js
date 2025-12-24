const modal = document.getElementById("my-modal");

const surpriseBtn = document.getElementById("surprise-btn");

const span = document.getElementsByClassName("close")[0];

surpriseBtn.onclick = () => {
    modal.style.display = "block";
    surpriseBtn.style.display = "none";
};

span.onclick = () => {
    modal.style.display = "none";
    surpriseBtn.style.display = "block";
};

window.onclick = (event) => {
    if (event.target == modal){
        modal.style.display = "none";
        surpriseBtn.style.display = "block";
    }
}