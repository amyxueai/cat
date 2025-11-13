document.addEventListener('DOMContentLoaded', () => {

    // 获取所有元素
    const summonButton = document.getElementById('summon-button');
    const catCrystalBall = document.getElementById('cat-crystal-ball');
    const catImage = document.getElementById('cat-image');
    
    // *** JS 新增内容 ***
    // 1. 获取信息文本元素
    const summonInfo = document.getElementById('summon-info');
    
    // 2. 初始化召唤计数器
    let summonCount = 0;

    // 绑定点击事件
    summonButton.addEventListener('click', summonCat);

    function summonCat() {
        // --- 步骤 1: 召唤准备 ---
        
        summonButton.disabled = true;
        summonButton.textContent = '吟唱咒语...';
        
        // 1. 隐藏旧猫咪 (淡出)
        catImage.classList.remove('show');
        
        // *** JS 修改 ***
        // 2. 隐藏旧的信息文本 (淡出)
        summonInfo.classList.remove('show');
        
        // 3. 显示水晶球 (淡入)
        catCrystalBall.classList.remove('fade-out');
        // 4. 水晶球开始发光
        catCrystalBall.classList.add('glowing'); 

        setTimeout(() => {
            summonButton.textContent = '能量汇聚中...';
        }, 500);

        // --- 步骤 3: 念出召唤咒语 (等待 2 秒) ---
        setTimeout(() => {
            
            // 5. 水晶球停止发光并开始淡出
            catCrystalBall.classList.remove('glowing');
            catCrystalBall.classList.add('fade-out'); 
            
            // 6. 同时开始获取猫咪图片
            fetch('https://api.thecatapi.com/v1/images/search')
                .then(response => {
                    if (!response.ok) {
                        throw new Error('网络响应失败，魔法能量被干扰！');
                    }
                    return response.json();
                })
                .then(data => {
                    // *** JS 修改：获取ID和URL ***
                    const catId = data[0].id;
                    const imageUrl = data[0].url;
                    
                    // 7. 增加计数器
                    summonCount++;
                    
                    // 8. 等待水晶球淡出动画(0.5s)完成后再显示猫咪
                    setTimeout(() => {
                        // 9. 设置图片源
                        catImage.src = imageUrl; 
                        // 10. 淡入显示图片
                        catImage.classList.add('show');
                        
                        // *** JS 新增内容 ***
                        // 11. 更新并显示信息文本
                        summonInfo.textContent = `猫咪ID: ${catId} | 已召唤 ${summonCount} 只`;
                        summonInfo.classList.add('show');

                        // 12. 【关键功能】设置一个“幻象消失”计时器
                        // 5秒后，猫咪幻象消失，水晶球复原
                        setTimeout(() => {
                            // 检查一下，防止用户连续点击时发生冲突
                            if (catImage.classList.contains('show')) {
                                catImage.classList.remove('show');
                                summonInfo.classList.remove('show');
                                catCrystalBall.classList.remove('fade-out');
                            }
                        }, 5000); // 猫咪显示 5 秒

                    }, 800); // 800ms 足够等待 500ms 的淡出
                })
                .catch(error => {
                    console.error('召唤失败:', error);
                    alert('召唤失败！黑暗能量阻碍了猫咪的到来。');
                    // 失败时，也要确保水晶球恢复
                    catCrystalBall.classList.remove('glowing', 'fade-out'); 
                })
                .finally(() => {
                    // 13. 恢复按钮
                    // 注意：按钮会立即恢复，允许用户在“幻象”消失前再次召唤
                    summonButton.disabled = false;
                    summonButton.textContent = '召唤一只猫咪！';
                });
            
        }, 2000); 
    }
});