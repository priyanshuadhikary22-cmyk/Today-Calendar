function showDate() {

    var date = new Date();
    var d = date.getDate();
    var m = date.getMonth() + 1;
    var y = date.getFullYear();

    var time = d + "/" + m + "/" + y;
    document.getElementById("MyCalendarDisplay").innerText = time;
    
}

showDate();