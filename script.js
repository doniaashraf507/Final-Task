function showWelcome() {
    var msg = document.getElementById('welcomeMsg');
    if (msg.style.display == 'block') {
        msg.style.display = 'none';
    } else {
        msg.style.display = 'block';
    }
}

// دالة تغيير لون الخلفية
var colors = ['#f5f5f5', '#fef9e7', '#f5eef8', '#eafaf1', '#fdedec'];
var index = 0;

function changeColor() {
    index = index + 1;
    if (index >= colors.length) {
        index = 0;
    }
    document.body.style.backgroundColor = colors[index];
}