// 游戏状态管理
class GameState {
    constructor() {
        this.currentScene = 1;
        this.isMuted = false;
        this.volume = 0.5;
        this.thrustPower = 0;
        this.countdownValue = 120;
        this.countdownInterval = null;
        this.audioContext = null;
        this.sounds = {};
        this.isThrusting = false;
        this.thrustInterval = null;
        
        this.initAudio();
        this.setupEventListeners();
        this.startBackgroundMusic();
    }
    
    // 初始化音频系统
    initAudio() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.createSounds();
        } catch (error) {
            console.log('音频系统初始化失败:', error);
        }
    }
    
    // 创建音效
    createSounds() {
        // 环境音效
        this.sounds.ambient = this.createAmbientSound();
        this.sounds.communication = this.createCommunicationSound();
        this.sounds.memory = this.createMemorySound();
        this.sounds.engine = this.createEngineSound();
        this.sounds.explosion = this.createExplosionSound();
        this.sounds.space = this.createSpaceSound();
        this.sounds.hope = this.createHopeSound();
    }
    
    // 创建环境音效
    createAmbientSound() {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(60, this.audioContext.currentTime);
        
        gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        return { oscillator, gainNode };
    }
    
    // 创建通信音效
    createCommunicationSound() {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();
        
        oscillator.type = 'square';
        oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
        
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1000, this.audioContext.currentTime);
        
        gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime);
        
        oscillator.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        return { oscillator, gainNode, filter };
    }
    
    // 创建回忆音效
    createMemorySound() {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.type = 'triangle';
        oscillator.frequency.setValueAtTime(220, this.audioContext.currentTime);
        
        gainNode.gain.setValueAtTime(0.15, this.audioContext.currentTime);
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        return { oscillator, gainNode };
    }
    
    // 创建引擎音效
    createEngineSound() {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();
        
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(100, this.audioContext.currentTime);
        
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(200, this.audioContext.currentTime);
        
        gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
        
        oscillator.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        return { oscillator, gainNode, filter };
    }
    
    // 创建爆炸音效
    createExplosionSound() {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.type = 'square';
        oscillator.frequency.setValueAtTime(50, this.audioContext.currentTime);
        
        gainNode.gain.setValueAtTime(0.5, this.audioContext.currentTime);
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        return { oscillator, gainNode };
    }
    
    // 创建太空音效
    createSpaceSound() {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(40, this.audioContext.currentTime);
        
        gainNode.gain.setValueAtTime(0.08, this.audioContext.currentTime);
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        return { oscillator, gainNode };
    }
    
    // 创建希望音效
    createHopeSound() {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.type = 'triangle';
        oscillator.frequency.setValueAtTime(440, this.audioContext.currentTime);
        
        gainNode.gain.setValueAtTime(0.12, this.audioContext.currentTime);
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        return { oscillator, gainNode };
    }
    
    // 设置事件监听器
    setupEventListeners() {
        // 音量变化监听
        document.addEventListener('volumechange', () => {
            this.handleVolumeChange();
        });
        
        // 触摸事件监听
        document.addEventListener('touchstart', (e) => {
            this.handleTouchStart(e);
        });
        
        document.addEventListener('touchend', (e) => {
            this.handleTouchEnd(e);
        });
        
        // 滑动事件监听
        let startY = 0;
        document.addEventListener('touchstart', (e) => {
            startY = e.touches[0].clientY;
        });
        
        document.addEventListener('touchend', (e) => {
            const endY = e.changedTouches[0].clientY;
            const deltaY = startY - endY;
            
            if (Math.abs(deltaY) > 50 && this.currentScene === 6) {
                this.handleSwipe(deltaY > 0 ? 'up' : 'down');
            }
        });
    }
    
    // 处理音量变化
    handleVolumeChange() {
        if (this.currentScene === 3) {
            this.showMemories();
        }
    }
    
    // 处理触摸开始
    handleTouchStart(e) {
        if (this.currentScene === 3) {
            this.showMemories();
        }
    }
    
    // 处理触摸结束
    handleTouchEnd(e) {
        // 触摸结束处理
    }
    
    // 处理滑动
    handleSwipe(direction) {
        if (this.currentScene === 6 && direction === 'up') {
            this.showEnding();
        }
    }
    
    // 开始背景音乐
    startBackgroundMusic() {
        if (!this.isMuted && this.sounds.ambient) {
            this.sounds.ambient.oscillator.start();
        }
    }
    
    // 切换场景
    switchScene(sceneNumber) {
        const currentSceneElement = document.getElementById(`scene${this.currentScene}`);
        const nextSceneElement = document.getElementById(`scene${sceneNumber}`);
        
        if (currentSceneElement && nextSceneElement) {
            currentSceneElement.classList.add('hidden');
            nextSceneElement.classList.remove('hidden');
            this.currentScene = sceneNumber;
            
            // 播放对应音效
            this.playSceneSound(sceneNumber);
        }
    }
    
    // 播放场景音效
    playSceneSound(sceneNumber) {
        if (this.isMuted) return;
        
        // 停止当前音效
        Object.values(this.sounds).forEach(sound => {
            if (sound.oscillator && sound.oscillator.stop) {
                try {
                    sound.oscillator.stop();
                } catch (e) {
                    // 忽略停止错误
                }
            }
        });
        
        // 播放新场景音效
        switch (sceneNumber) {
            case 1:
                if (this.sounds.ambient) {
                    this.sounds.ambient.oscillator.start();
                }
                break;
            case 2:
                if (this.sounds.communication) {
                    this.sounds.communication.oscillator.start();
                }
                break;
            case 3:
                if (this.sounds.memory) {
                    this.sounds.memory.oscillator.start();
                }
                break;
            case 4:
                if (this.sounds.engine) {
                    this.sounds.engine.oscillator.start();
                }
                break;
            case 5:
                if (this.sounds.explosion) {
                    this.sounds.explosion.oscillator.start();
                }
                break;
            case 6:
                if (this.sounds.space) {
                    this.sounds.space.oscillator.start();
                }
                break;
            case 7:
                if (this.sounds.hope) {
                    this.sounds.hope.oscillator.start();
                }
                break;
        }
    }
    
    // 切换静音
    toggleMute() {
        this.isMuted = !this.isMuted;
        const muteBtn = document.getElementById('muteBtn');
        
        if (this.isMuted) {
            muteBtn.textContent = '🔇';
            // 停止所有音效
            Object.values(this.sounds).forEach(sound => {
                if (sound.gainNode) {
                    sound.gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
                }
            });
        } else {
            muteBtn.textContent = '🔊';
            // 恢复音效
            this.playSceneSound(this.currentScene);
        }
    }
    
    // 改变音量
    changeVolume(value) {
        this.volume = value / 100;
        
        if (!this.isMuted) {
            Object.values(this.sounds).forEach(sound => {
                if (sound.gainNode) {
                    const baseVolume = sound.gainNode.gain.value / 0.5; // 获取基础音量比例
                    sound.gainNode.gain.setValueAtTime(baseVolume * this.volume, this.audioContext.currentTime);
                }
            });
        }
    }
    
    // 开始推进
    startThrust() {
        this.isThrusting = true;
        const gaugeFill = document.querySelector('.gauge-fill');
        const countdownElement = document.getElementById('countdown');
        
        // 增加推进功率
        this.thrustInterval = setInterval(() => {
            if (this.thrustPower < 100) {
                this.thrustPower += 2;
                gaugeFill.style.setProperty('--power', `${this.thrustPower}%`);
                
                // 加速倒计时
                if (this.countdownValue > 0) {
                    this.countdownValue -= 0.5;
                    countdownElement.textContent = Math.ceil(this.countdownValue);
                }
                
                // 推进功率达到100%时触发地球毁灭
                if (this.thrustPower >= 100) {
                    this.stopThrust();
                    setTimeout(() => {
                        this.explodeEarth();
                    }, 1000);
                }
            }
        }, 100);
    }
    
    // 停止推进
    stopThrust() {
        this.isThrusting = false;
        if (this.thrustInterval) {
            clearInterval(this.thrustInterval);
        }
    }
    
    // 地球爆炸
    explodeEarth() {
        this.switchScene(5);
        
        // 播放爆炸动画
        setTimeout(() => {
            this.switchScene(6);
        }, 3000);
    }
    
    // 创建用户星星
    createStar() {
        const userName = document.getElementById('userName').value.trim();
        const userStar = document.querySelector('.user-star');
        const personalMessage = document.getElementById('personalMessage');
        
        if (userName) {
            userStar.style.opacity = '1';
            personalMessage.textContent = `${userName}，你已成为人类新希望的一部分。`;
        } else {
            alert('请输入您的名字');
        }
    }
}

// 全局游戏实例
let game;

// 游戏函数
function startMission() {
    game.switchScene(2);
}

function showMemories() {
    game.switchScene(3);
}

function startEngine() {
    game.switchScene(4);
    game.startCountdown();
}

function showEnding() {
    game.switchScene(7);
}

function createStar() {
    game.createStar();
}

function toggleMute() {
    game.toggleMute();
}

function changeVolume(value) {
    game.changeVolume(value);
}

// 页面加载完成后初始化游戏
document.addEventListener('DOMContentLoaded', () => {
    game = new GameState();
    
    // 添加倒计时功能
    game.startCountdown = function() {
        this.countdownInterval = setInterval(() => {
            if (!this.isThrusting && this.countdownValue > 0) {
                this.countdownValue -= 1;
                const countdownElement = document.getElementById('countdown');
                countdownElement.textContent = this.countdownValue;
                
                if (this.countdownValue <= 0) {
                    clearInterval(this.countdownInterval);
                    this.explodeEarth();
                }
            }
        }, 1000);
    };
    
    // 添加键盘事件监听
    document.addEventListener('keydown', (e) => {
        switch (e.code) {
            case 'Space':
                if (game.currentScene === 4) {
                    game.startThrust();
                }
                break;
            case 'Enter':
                if (game.currentScene === 7) {
                    createStar();
                }
                break;
        }
    });
    
    document.addEventListener('keyup', (e) => {
        if (e.code === 'Space' && game.currentScene === 4) {
            game.stopThrust();
        }
    });
    
    console.log('游戏已初始化 - 2045：地球末日');
});

// 防止右键菜单
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// 防止选择文本
document.addEventListener('selectstart', (e) => {
    e.preventDefault();
});
