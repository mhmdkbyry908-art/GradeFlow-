const addbtn = document.querySelector('#addBtn')
const leftinp = document.querySelectorAll('.form-card input')
const right = document.querySelectorAll('.stat-btn')
const list = document.querySelector('#list')
const message = document.querySelector('#message')
const count = document.querySelector('#count')
const result = document.querySelector('#result')
const resultTitle = document.querySelector('#resultTitle')
const resultText = document.querySelector('#resultText')
const nameRegex = /^[\p{L}]+(?:[ '\u2019-][\p{L}]+)*$/u
const scoreRegex = /^(?:[0-9]|1[0-9]|20)(?:\.[0-9]{1,2})?$/
let dataBase = []

try {
    dataBase = JSON.parse(localStorage.getItem('gradeFlowStudents')) || []
    if (!Array.isArray(dataBase)) {
        dataBase = []
    }

} catch (error) {
    dataBase = []
}

function saveData() {
    localStorage.setItem('gradeFlowStudents',JSON.stringify(dataBase))
}

function renderList() {
    list.innerHTML = ''
    count.textContent = dataBase.length + ' Students'
    if (dataBase.length == 0) {
        const empty = document.createElement('li')
        empty.className = 'empty'
        empty.textContent = 'No students added yet.'
        list.append(empty)
        return
    }

    dataBase.forEach((val, i) => {
        const li = document.createElement('li')
        const info = document.createElement('div')
        info.className = 'student-info'
        const name = document.createElement('h3')
        name.textContent = val.name
        const number = document.createElement('p')
        number.textContent = 'Student #' + (i + 1)
        info.append(name, number)
        const actions = document.createElement('div')
        actions.className = 'student-actions'
        const score = document.createElement('span')
        score.className = 'score'
        score.textContent = val.score + ' / 20'
        const deleteBtn = document.createElement('button')
        deleteBtn.className = 'delete-btn'
        deleteBtn.textContent = 'Delete'
        deleteBtn.addEventListener('click', () => {
            dataBase.splice(i, 1)
            saveData()
            renderList()
        })
        actions.append(score, deleteBtn)
        li.append(info, actions)
        list.append(li)
    })

}

addbtn.addEventListener('click', () => {
    const studentName = leftinp[0].value.trim()
    const studentScore = leftinp[1].value.trim()
    if (studentName == '' || studentScore == '') {
        message.textContent = 'Please fill in all fields.'
        return
    }
    if (!nameRegex.test(studentName)) {
        message.textContent = 'Please enter a valid name.'
        return
    }
    if (!scoreRegex.test(studentScore)) {
        message.textContent = 'Score must be between 0 and 20.'
        return
    }
    const temp = {
        name: studentName,
        score: Number(studentScore)
    }
    dataBase.push(temp)
    saveData()
    renderList()
    leftinp.forEach((item) => item.value = '')
    message.textContent = ''

})

right[0].addEventListener('click', () => {
    if (dataBase.length == 0) {
        alert('No students available.')
        return
    }
    let min = Number(dataBase[0].score)
    let minIndex = 0
    dataBase.forEach((val, i) => {
        if (Number(val.score) < min) {
            min = Number(val.score)
            minIndex = i
        }

    })
    showResult('Minimum Score',dataBase[minIndex].name + ' - ' + min)
})

right[1].addEventListener('click', () => {

    if (dataBase.length == 0) {
        alert('No students available.')
        return
    }
    let max = Number(dataBase[0].score)
    let maxIndex = 0
    dataBase.forEach((val, i) => {
        if (Number(val.score) > max) {
            max = Number(val.score)
            maxIndex = i
        }
    })

    showResult('Maximum Score',dataBase[maxIndex].name + ' - ' + max)

})
function showResult(title, text) {
    result.style.display = 'block'
    resultTitle.textContent = title
    resultText.textContent = text
}

right[2].addEventListener('click', () => {
    if (dataBase.length == 0) {
        showResult('No Students','Please add a student first.')
        return
    }
    let total = 0
    dataBase.map((val) => {
        total += Number(val.score)
    })
    const avg = total / dataBase.length
    showResult(
        'Average Score',
        avg.toFixed(2) + ' / 20'
    )
})

renderList()