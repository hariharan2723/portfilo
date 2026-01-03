function sendMsg() {
    alert("Message sent successfully!");
}

function showSection(id) {
    var sections = document.querySelectorAll('.section');
    sections.forEach(function(sec){
        sec.classList.remove('active');
    });
    document.getElementById(id).classList.add('active');
}
