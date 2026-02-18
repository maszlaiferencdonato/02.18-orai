function Felvesz(){
    let table = document.createElement("table");
    let rows = document.getElementById("rows").value;
    let columns = document.getElementById("columns").value;
    for (let index = 0; index < rows; index++) 
        {
            let tr = document.createElement("tr");
            for (let i = 0; i < columns; i++) 
            {
                let td = document.createElement("td");
                td.textContent = Math.round(Math.random()*9000 +1000);
                tr.appendChild(td);
            }
            table.appendChild(tr);
        }
    document.getElementById("container").appendChild(table);

    let borderWidth = document.getElementById("border_width").value;
    .style.border = `${borderWidth}px solid black`;



}