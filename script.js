function letrehoz() {
    const div = document.getElementById("DIV_generalt_lista");
    const lista = document.createElement("ol");
    div.appendChild(lista);
    const darab = document.getElementById("elemek_szam").value;
    for (let index = 0; index < darab; index++) {
        const li = document.createElement("li");
        lista.appendChild(li);
    }
}

function szinez() {
    const nth_first = document.getElementById("nth_first").value;
    const nth_n = document.getElementById("nth_n").value;
    const szin = document.getElementById("szinek_listaja").value;
    const listaElemek = document.querySelectorAll("ol li");
    for (let index = 0; index < listaElemek.length; index++) {
        const pozicio = index + 1;
        if (pozicio >= nth_first && (pozicio - nth_first) % nth_n === 0) {
            listaElemek[index].style.backgroundColor = szin;
        }
    }
}


function szelektorParamterValtozas(kuldo, mi_valtozott) {
    document.getElementById(mi_valtozott).innerHTML = kuldo.value;
}

function szinekTorles() {
    let osszes_li_elem = document.getElementsByTagName("li");

    for (let index = 0; index < osszes_li_elem.length; index++) {
        osszes_li_elem[index].style.backgroundColor = "";
    }
}
