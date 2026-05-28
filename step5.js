let addCount = 0;
const bgColors = ['lightblue', 'lightgreen', 'lightcoral'];
let bgColorIndex = 0;

const textBox = document.getElementById('textBox');
const displayBtn = document.getElementById('displayBtn');
const changeBgBtn = document.getElementById('changeBgBtn');
const displayArea = document.getElementById('displayArea');
const textTableBody = document.getElementById('textTableBody');

displayBtn.addEventListener('click', () => {
    const textValue = textBox.value.trim();

    if (textValue === "") {
        alert("入力値が空です。");
        return;
    }

    displayArea.textContent = textValue;
    displayArea.classList.toggle('highlight');
    addTableRow(textValue);
    updateCount(1);
});

changeBgBtn.addEventListener('click', () => {
    document.body.style.backgroundColor = bgColors[bgColorIndex];
    bgColorIndex = (bgColorIndex + 1) % bgColors.length;
});

function addTableRow(text) {
    const row = document.createElement('tr');

    const textTd = document.createElement('td');
    textTd.textContent = text;
    row.appendChild(textTd);

    const actionTd = document.createElement('td');
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '削除';
    
    deleteBtn.addEventListener('click', () => {
        row.remove();
        updateCount(-1);
    });
    
    actionTd.appendChild(deleteBtn);
    row.appendChild(actionTd);

    textTableBody.appendChild(row);

    if (textTableBody.rows.length > 3) {
        textTableBody.deleteRow(0);
    }
}

function updateCount() {
  const currentRows = textTableBody.rows.length;

  if (currentRows >= 3) {
      displayBtn.style.display = 'none';
  } else {
      displayBtn.style.display = 'inline-block';
  }
}

for (let i = 1; i <= 5; i++) {
    console.log(`ループ回数: ${i}`);
}