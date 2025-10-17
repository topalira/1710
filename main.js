let stiv_text = "Самые лучшие люди те, благодаря которым ты              улыбаешься чаще всего.";

let st_photo = document.querySelector("#photo1 img");
st_photo.src = "/img/st.jpeg";

let st_about = document.getElementById("about1");
st_about.innerHTML = stiv_text; 

let st_name = document.getElementById("name1");
st_name.innerHTML = "Стив Джобс"; 


let elon_text = "Если что-то не терпит неудачу, вы недостаточно инновационно подходите к делу.";

let el_photo = document.querySelector("#photo2 img");
el_photo.src = "/img/el.jpeg";

let el_about = document.getElementById("about2");
el_about.innerHTML = elon_text; 

let el_name = document.getElementById("name2");
el_name.innerHTML = "Илон Маск"; 


let pavel_text = "Человечество находится в рабстве у организованных преступных группировок, называющих себя «государствами».";

let pv_photo = document.querySelector("#photo3 img");
pv_photo.src = "/img/pv.jpeg";

let pv_about = document.getElementById("about3");
pv_about.innerHTML = pavel_text; 

let pv_name = document.getElementById("name3");
pv_name.innerHTML = "Павел Дуров"; 