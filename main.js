let grid = document.getElementById('grid')
let insert = document.querySelector('#insert')
let remove = document.querySelector('#remove')

let color = document.querySelector('#color')

let count = 0
const insertBox = () => {
    if (grid.children.length <= 29) {
        let square = document.createElement('div')
        square.className = "box bg-yellow-600"
        square.innerText = count
        grid.appendChild(square)
        count = count + 1
    } else {
        window.alert("No Space Available")
    }
}


insert.addEventListener("click", insertBox)


const removeBox = () => {
    grid.removeChild(grid.children[0])
}

remove.addEventListener("click", removeBox)

const changeColor = () => {
    let boxes = document.querySelectorAll('.box.bg-yellow-600') 
    boxes.forEach(box => {
        box.className = "box bg-purple-500";
    });
}
 color.addEventListener("click", changeColor)
