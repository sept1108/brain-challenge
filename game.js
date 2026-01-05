// ===== 游戏状态管理 =====
const gameState = {
    currentScreen: 'start',
    currentLevel: 1,
    currentQuestion: 0,
    score: 0,
    lives: 3,
    totalQuestions: 5,
    questions: [],
    hasUsedHint: false,
    isAnswered: false,
    correctCount: 0,
    consecutiveCorrect: 0,
    maxCombo: 0,
    hintsRemaining: 1
};

// ===== 玩家数据 =====
const playerData = {
    highScore: 0,
    totalGames: 0,
    unlockedLevels: 1
};

// ===== DOM 元素缓存 =====
const screens = {
    start: document.getElementById('start-screen'),
    level: document.getElementById('level-screen'),
    game: document.getElementById('game-screen'),
    gameOver: document.getElementById('game-over-screen'),
    help: document.getElementById('help-screen')
};

// ===== 游戏初始化 =====
function initGame() {
    loadPlayerData();
    setupEventListeners();
    updateStatsDisplay();
    generateLevelButtons();
}

// ===== 数据管理 =====
function loadPlayerData() {
    const savedData = localStorage.getItem('brainChallengeData');
    if (savedData) {
        Object.assign(playerData, JSON.parse(savedData));
    }
}

function savePlayerData() {
    localStorage.setItem('brainChallengeData', JSON.stringify(playerData));
}

// ===== 事件监听器 =====
function setupEventListeners() {
    // 开始游戏按钮
    document.getElementById('start-game').addEventListener('click', () => {
        startNewGame();
    });

    // 选择关卡按钮
    document.getElementById('select-level').addEventListener('click', () => {
        showScreen('level');
    });

    // 游戏说明按钮
    document.getElementById('how-to-play').addEventListener('click', () => {
        showScreen('help');
    });

    // 返回按钮
    document.getElementById('back-to-menu').addEventListener('click', () => {
        showScreen('start');
    });

    document.getElementById('back-to-menu2').addEventListener('click', () => {
        showScreen('start');
    });

    // 重新挑战按钮
    document.getElementById('retry-btn').addEventListener('click', () => {
        startNewGame(gameState.currentLevel);
    });

    // 下一关卡按钮
    document.getElementById('next-level-btn').addEventListener('click', () => {
        const nextLevel = gameState.currentLevel + 1;
        if (nextLevel <= playerData.unlockedLevels) {
            startNewGame(nextLevel);
        }
    });

    // 返回首页按钮
    document.getElementById('back-home-btn').addEventListener('click', () => {
        showScreen('start');
        updateStatsDisplay();
        generateLevelButtons();
    });

    // 下一题按钮
    document.getElementById('next-btn').addEventListener('click', () => {
        if (gameState.currentQuestion < gameState.totalQuestions - 1) {
            gameState.currentQuestion++;
            loadQuestion();
        } else {
            finishLevel();
        }
    });

    // 提示按钮
    document.getElementById('hint-btn').addEventListener('click', useHint);
}

// ===== 屏幕管理 =====
function showScreen(screenName) {
    // 隐藏所有屏幕
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
    });

    // 显示目标屏幕
    screens[screenName].classList.add('active');
    gameState.currentScreen = screenName;
}

// ===== 数据展示更新 =====
function updateStatsDisplay() {
    document.getElementById('high-score').textContent = playerData.highScore;
    document.getElementById('total-games').textContent = playerData.totalGames;
    document.getElementById('unlocked-levels').textContent = `${playerData.unlockedLevels}/${getTotalLevels()}`;
}

// ===== 关卡管理 =====
function generateLevelButtons() {
    const levelGrid = document.getElementById('level-grid');
    levelGrid.innerHTML = '';

    for (let i = 1; i <= getTotalLevels(); i++) {
        const button = document.createElement('button');
        button.className = 'level-btn';
        button.innerHTML = `
            ${i}
            <span class="level-name">${getLevelName(i)}</span>
        `;

        if (i > playerData.unlockedLevels) {
            button.classList.add('locked');
            button.innerHTML = `
                ${i}
                <span class="level-name">${getLevelName(i)}</span>
                <span style="font-size:10px;display:block;margin-top:2px;">(锁定)</span>
            `;
        } else if (i === gameState.currentLevel) {
            button.classList.add('current');
        }

        button.addEventListener('click', () => {
            if (i <= playerData.unlockedLevels) {
                startNewGame(i);
            }
        });

        levelGrid.appendChild(button);
    }
}

// ===== 游戏流程管理 =====
function startNewGame(level = 1) {
    // 重置游戏状态
    gameState.currentLevel = level;
    gameState.currentQuestion = 0;
    gameState.score = 0;
    gameState.lives = 3;
    gameState.hasUsedHint = false;
    gameState.isAnswered = false;
    gameState.correctCount = 0;
    gameState.consecutiveCorrect = 0;
    gameState.maxCombo = 0;
    gameState.hintsRemaining = 1;
    
    // 加载问题
    gameState.questions = getQuestionsByLevel(level);
    gameState.totalQuestions = gameState.questions.length;

    // 更新显示
    document.getElementById('current-level').textContent = level;
    document.getElementById('current-score').textContent = 0;
    document.getElementById('combo-count').textContent = 0;
    document.getElementById('hint-count').textContent = gameState.hintsRemaining;
    
    // 更新生命值显示
    updateLivesDisplay();
    
    // 重置按钮状态
    document.getElementById('hint-btn').disabled = false;
    document.getElementById('next-btn').disabled = true;
    
    // 清除结果消息
    document.getElementById('result-message').className = 'result-message';
    
    // 隐藏解锁消息和下一关按钮
    document.getElementById('unlock-message').style.display = 'none';
    document.getElementById('next-level-btn').style.display = 'none';
    
    // 显示游戏界面
    showScreen('game');
    
    // 加载第一个问题
    loadQuestion();
}

function updateLivesDisplay() {
    const livesContainer = document.getElementById('lives');
    livesContainer.innerHTML = '';
    
    for (let i = 0; i < gameState.lives; i++) {
        const heart = document.createElement('i');
        heart.className = 'fas fa-heart';
        livesContainer.appendChild(heart);
    }
}

// ===== 题目管理 =====
function loadQuestion() {
    const question = gameState.questions[gameState.currentQuestion];
    
    if (!question) return;
    
    // 更新问题编号显示
    document.getElementById('question-index').textContent = gameState.currentQuestion + 1;
    document.getElementById('total-questions').textContent = gameState.totalQuestions;
    
    // 设置问题文本
    document.getElementById('question-text').textContent = question.question;
    
    // 生成选项按钮
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
        
        button.addEventListener('click', () => {
            if (!gameState.isAnswered) {
                checkAnswer(index, button);
            }
        });
        
        optionsContainer.appendChild(button);
    });
    
    // 重置状态
    gameState.isAnswered = false;
    document.getElementById('next-btn').disabled = true;
    document.getElementById('result-message').className = 'result-message';
}

// ===== 答案检查 =====
function checkAnswer(selectedIndex, buttonElement) {
    const question = gameState.questions[gameState.currentQuestion];
    const isCorrect = selectedIndex === question.correct;
    const options = document.querySelectorAll('.option-btn');
    
    // 禁用所有选项按钮
    options.forEach(btn => {
        btn.classList.add('disabled');
        btn.disabled = true;
    });
    
    // 标记正确和错误答案
    options.forEach((btn, index) => {
        if (index === question.correct) {
            btn.classList.add('correct');
        } else if (index === selectedIndex && !isCorrect) {
            btn.classList.add('wrong');
        }
    });
    
    // 更新连击计数
    if (isCorrect) {
        gameState.consecutiveCorrect++;
        gameState.maxCombo = Math.max(gameState.maxCombo, gameState.consecutiveCorrect);
        document.getElementById('combo-count').textContent = gameState.consecutiveCorrect;
    } else {
        gameState.consecutiveCorrect = 0;
        document.getElementById('combo-count').textContent = 0;
    }
    
    // 显示结果消息
    const resultMessage = document.getElementById('result-message');
    if (isCorrect) {
        // 计算得分（基础分 + 连击奖励）
        let baseScore = 10;
        let comboBonus = Math.floor(gameState.consecutiveCorrect / 3) * 5;
        let totalScore = baseScore + comboBonus;
        
        gameState.score += totalScore;
        gameState.correctCount++;
        
        resultMessage.textContent = `✓ 回答正确！+${totalScore}分（基础${baseScore}分${comboBonus > 0 ? `+连击${comboBonus}分` : ''}）`;
        resultMessage.className = 'result-message correct';
        
        // 更新分数显示
        document.getElementById('current-score').textContent = gameState.score;
    } else {
        resultMessage.textContent = `✗ 回答错误！正确答案是：${question.options[question.correct]}`;
        resultMessage.className = 'result-message wrong';
        
        // 扣生命值
        gameState.lives--;
        updateLivesDisplay();
        
        // 检查游戏是否结束
        if (gameState.lives <= 0) {
            setTimeout(finishLevel, 1500);
            return;
        }
    }
    
    gameState.isAnswered = true;
    document.getElementById('next-btn').disabled = false;
}

// ===== 提示功能 =====
function useHint() {
    if (gameState.hasUsedHint || gameState.isAnswered || gameState.hintsRemaining <= 0) return;
    
    const question = gameState.questions[gameState.currentQuestion];
    const options = document.querySelectorAll('.option-btn');
    let wrongOptions = [];
    
    // 找出所有错误选项的索引
    options.forEach((btn, index) => {
        if (index !== question.correct) {
            wrongOptions.push(index);
        }
    });
    
    // 随机移除一个错误选项
    if (wrongOptions.length > 0) {
        const randomIndex = Math.floor(Math.random() * wrongOptions.length);
        const optionToRemove = wrongOptions[randomIndex];
        
        options[optionToRemove].style.opacity = '0.3';
        options[optionToRemove].classList.add('disabled');
        options[optionToRemove].disabled = true;
    }
    
    gameState.hasUsedHint = true;
    gameState.hintsRemaining--;
    document.getElementById('hint-count').textContent = gameState.hintsRemaining;
    document.getElementById('hint-btn').disabled = true;
}

// ===== 游戏结束处理 =====
function finishLevel() {
    // 更新玩家数据
    playerData.totalGames++;
    playerData.highScore = Math.max(playerData.highScore, gameState.score);
    
    // 解锁下一关
    const passed = gameState.lives > 0;
    let unlockedNewLevel = false;
    
    if (passed) {
        if (gameState.currentLevel === playerData.unlockedLevels) {
            playerData.unlockedLevels = Math.min(playerData.unlockedLevels + 1, getTotalLevels());
            unlockedNewLevel = true;
        }
    }
    
    // 保存数据
    savePlayerData();
    
    // 显示游戏结束界面
    showGameOverScreen(passed, unlockedNewLevel);
}

function showGameOverScreen(passed, unlockedNewLevel) {
    const accuracy = Math.round((gameState.correctCount / gameState.totalQuestions) * 100);
    
    document.getElementById('final-score').textContent = gameState.score;
    document.getElementById('accuracy-rate').textContent = `${accuracy}%`;
    document.getElementById('max-combo').textContent = gameState.maxCombo;
    
    const resultElement = document.getElementById('level-result');
    resultElement.textContent = passed ? '成功' : '失败';
    
    if (passed) {
        resultElement.style.color = '#28a745';
        
        // 显示解锁消息
        if (unlockedNewLevel && gameState.currentLevel < getTotalLevels()) {
            const nextLevel = gameState.currentLevel + 1;
            document.getElementById('unlock-level-info').textContent = 
                `已解锁第${nextLevel}关：${getLevelName(nextLevel)}`;
            document.getElementById('unlock-message').style.display = 'flex';
        }
        
        // 显示下一关按钮（如果还有下一关且已解锁）
        if (gameState.currentLevel < getTotalLevels() && playerData.unlockedLevels > gameState.currentLevel) {
            document.getElementById('next-level-btn').style.display = 'flex';
        }
    } else {
        resultElement.style.color = '#dc3545';
    }
    
    showScreen('gameOver');
}

// ===== 页面加载完成后初始化游戏 =====
document.addEventListener('DOMContentLoaded', initGame);