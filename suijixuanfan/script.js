// 存储食物选项
let foodOptions = [];

// DOM元素
const foodInput = document.getElementById('foodInput');
const addBtn = document.getElementById('addBtn');
const optionsList = document.getElementById('optionsList');
const randomBtn = document.getElementById('randomBtn');
const result = document.getElementById('result');

// 从本地存储加载数据
function loadFromLocalStorage() {
    const savedOptions = localStorage.getItem('foodOptions');
    if (savedOptions) {
        foodOptions = JSON.parse(savedOptions);
        renderOptions();
    }
}

// 保存数据到本地存储
function saveToLocalStorage() {
    localStorage.setItem('foodOptions', JSON.stringify(foodOptions));
}

// 添加食物选项
function addFood() {
    const food = foodInput.value.trim();
    if (food) {
        foodOptions.push(food);
        foodInput.value = '';
        renderOptions();
        saveToLocalStorage();
    }
}

// 删除食物选项
function deleteFood(index) {
    foodOptions.splice(index, 1);
    renderOptions();
    saveToLocalStorage();
}

// 渲染选项列表
function renderOptions() {
    optionsList.innerHTML = '';
    foodOptions.forEach((food, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${food}</span>
            <button class="delete-btn" onclick="deleteFood(${index})">删除</button>
        `;
        optionsList.appendChild(li);
    });
}

// 随机选择食物
function randomSelect() {
    if (foodOptions.length === 0) {
        result.textContent = '请先添加食物选项！';
        return;
    }
    
    const randomIndex = Math.floor(Math.random() * foodOptions.length);
    const selectedFood = foodOptions[randomIndex];
    
    // 动画效果
    result.textContent = '';
    setTimeout(() => {
        result.textContent = selectedFood;
    }, 100);
}

// 事件监听器
addBtn.addEventListener('click', addFood);
foodInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addFood();
    }
});
randomBtn.addEventListener('click', randomSelect);

// 初始化
loadFromLocalStorage();