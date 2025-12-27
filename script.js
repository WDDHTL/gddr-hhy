/* ===== 登录功能模块 ===== */
/**
 * 初始化登录功能 - 兼容两个页面的不同登录方式
 * 首页使用独立登录页面，详情页使用模态框登录
 */
function initLogin() {
    // 如果是首页(index.html)，则不启用弹窗登录功能（使用独立登录页面）
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/')) {
        return;
    }
    
    // 获取登录弹窗元素，兼容两个页面的不同ID
    const loginModal = document.getElementById('loginModal') || document.getElementById('login-modal');
    if (!loginModal) return;
    
    // 获取登录按钮元素，兼容两个页面的不同ID
    const loginBtn = document.getElementById('loginBtn') || document.getElementById('login-link');
    
    // 获取关闭按钮元素，兼容两个页面的不同选择器
    const closeBtn = document.querySelector('.close') || document.getElementById('close-btn');
    
    // 获取登录表单元素，兼容两个页面的不同选择器
    const loginForm = document.getElementById('loginForm') || loginModal.querySelector('form');
    
    if (!loginBtn || !closeBtn || !loginForm) return;
    
    // 打开登录弹窗 - 点击登录按钮时显示模态框 
    loginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        loginModal.style.display = 'block';
    });
    
    // 关闭登录弹窗 - 点击关闭按钮时隐藏模态框
    closeBtn.addEventListener('click', () => {
        loginModal.style.display = 'none';
    });
    
    // 点击弹窗外部关闭弹窗 - 增强用户体验
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) {
            loginModal.style.display = 'none';
        }
    });
    
    // 登录表单提交处理
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // 验证账号密码 - 简单验证逻辑
        if (username === '123' && password === '123') {
            alert('登录成功！');
            loginModal.style.display = 'none';
            // 可以在这里添加登录成功后的操作，如显示用户名等
        } else {
            alert('账号或密码错误，请重新输入！');
        }
        
        // 清空表单
        loginForm.reset();
    });
}

// 轮播图功能
const carouselItems = document.querySelectorAll('.carousel-item');
const indicators = document.querySelectorAll('.carousel-indicators span');
const prevBtn = document.querySelector('.carousel-controls .prev');
const nextBtn = document.querySelector('.carousel-controls .next');
let currentSlide = 0;
let slideInterval;

// 初始化轮播图
function initCarousel() {
    // 显示第一个轮播项
    showSlide(0);
    // 设置自动轮播
    slideInterval = setInterval(nextSlide, 3000);
}

// 显示指定轮播项
function showSlide(index) {
    // 隐藏所有轮播项
    carouselItems.forEach(item => item.classList.remove('active'));
    // 移除所有指示器的激活状态
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    // 显示当前轮播项
    carouselItems[index].classList.add('active');
    // 激活当前指示器
    indicators[index].classList.add('active');
    
    // 更新当前轮播索引
    currentSlide = index;
}

// 显示下一个轮播项
function nextSlide() {
    let nextIndex = currentSlide + 1;
    if (nextIndex >= carouselItems.length) {
        nextIndex = 0;
    }
    showSlide(nextIndex);
}

// 显示上一个轮播项
function prevSlide() {
    let prevIndex = currentSlide - 1;
    if (prevIndex < 0) {
        prevIndex = carouselItems.length - 1;
    }
    showSlide(prevIndex);
}

// 点击指示器切换轮播项
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        showSlide(index);
        // 重置自动轮播定时器
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 3000);
    });
});

// 点击上一页按钮
prevBtn.addEventListener('click', () => {
    prevSlide();
    // 重置自动轮播定时器
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 3000);
});

// 点击下一页按钮
nextBtn.addEventListener('click', () => {
    nextSlide();
    // 重置自动轮播定时器
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 3000);
});

// 商品点击跳转功能
const productItems = document.querySelectorAll('.product-item');

productItems.forEach(item => {
    item.addEventListener('click', () => {
        // 获取商品ID并跳转到详情页面
        const productId = item.getAttribute('data-id');
        window.location.href = `detail.html?id=${productId}`;
    });
});

// 模拟商品数据
const products = {
    1: {
        name: "华硕15.6英寸便携显示器 全高清IPS屏 USB-C接口",
        price: "¥1409.73",
        image: "素材/华硕（ASUS） 15.6英寸便携显示器 全高清IPS屏 USB-C接口 迷你HDMI 防眩光蓝光滤镜 商务旅行外接显示器.avif",
        description: "华硕15.6英寸便携显示器采用全高清IPS屏幕，支持USB-C接口和迷你HDMI接口，具有防眩光蓝光滤镜，适合商务旅行使用。",
        params: {
            品牌: "华硕",
            型号: "15.6英寸便携显示器",
            屏幕尺寸: "15.6英寸",
            接口: "USB-C、迷你HDMI",
            分辨率: "全高清",
            面板类型: "IPS"
        }
    },
    2: {
        name: "OPPO Reno14 16GB+512GB 2025新品 5G手机",
        price: "¥1199.00",
        image: "素材/OPPO.avif",
        description: "OPPO Reno14 2025新品5G手机，配备16GB+512GB大内存，支持高速5G网络，拍照效果出色。",
        params: {
            品牌: "OPPO",
            型号: "Reno14",
            存储容量: "16GB+512GB",
            网络类型: "5G",
            屏幕尺寸: "6.7英寸",
            电池容量: "5000mAh"
        }
    },
    3: {
        name: "圣诞麋鹿围巾 红色小鹿围巾女 秋冬保暖",
        price: "¥7.79",
        image: "素材/围脖.avif",
        description: "圣诞麋鹿围巾采用柔软面料制作，红色小鹿图案设计，适合秋冬季节保暖使用。",
        params: {
            品牌: "圣诞麋鹿",
            材质: "柔软面料",
            颜色: "红色",
            图案: "小鹿",
            季节: "秋冬",
            功能: "保暖"
        }
    },
    4: {
        name: "Morelax全实木推拉门衣柜 1.2米 现代简约",
        price: "¥2118.00",
        image: "素材/柜子.avif",
        description: "Morelax全实木推拉门衣柜采用现代简约设计，1.2米宽度，实木材质坚固耐用。",
        params: {
            品牌: "Morelax",
            材质: "全实木",
            尺寸: "1.2米",
            门型: "推拉门",
            风格: "现代简约",
            功能: "衣柜"
        }
    }
};

// 初始化商品详情页
function initDetailPage() {
    // 获取URL参数
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    // 如果没有商品ID，默认显示第一个商品
    const product = products[productId] || products[1];
    
    // 更新商品信息
    const productImage = document.getElementById('product-image');
    const productTitle = document.getElementById('product-title');
    const productPrice = document.getElementById('product-price');
    const productDesc = document.getElementById('product-desc');
    
    if (productImage) productImage.src = product.image;
    if (productTitle) productTitle.textContent = product.name;
    if (productPrice) productPrice.textContent = product.price;
    
    if (productDesc) {
        // 构建商品描述HTML
        let descHTML = `<p>${product.description}</p>`;
        descHTML += '<p>商品参数：</p>';
        descHTML += '<ul>';
        
        for (const [key, value] of Object.entries(product.params)) {
            descHTML += `<li>${key}：${value}</li>`;
        }
        
        descHTML += '</ul>';
        productDesc.innerHTML = descHTML;
    }
    
    // 更新规格参数表格
    updateSpecTable(product);
}

// 更新规格参数表格
function updateSpecTable(product) {
    const specBrand = document.getElementById('spec-brand');
    const specModel = document.getElementById('spec-model');
    const specScreen = document.getElementById('spec-screen');
    const specStorage = document.getElementById('spec-storage');
    const specBattery = document.getElementById('spec-battery');
    
    if (specBrand) specBrand.textContent = product.params['品牌'] || '未知';
    if (specModel) specModel.textContent = product.params['型号'] || '未知';
    if (specScreen) specScreen.textContent = product.params['屏幕尺寸'] || '未知';
    if (specStorage) specStorage.textContent = product.params['存储容量'] || '未知';
    if (specBattery) specBattery.textContent = product.params['电池容量'] || '未知';
}

// 标签页切换功能
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // 移除所有活跃状态
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // 添加活跃状态到当前标签
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// 图片缩略图切换功能
function initImageThumbnails() {
    const thumbnails = document.querySelectorAll('.thumb');
    const mainImage = document.getElementById('product-image');
    
    if (!mainImage || thumbnails.length === 0) return;
    
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', () => {
            // 更新主图片
            mainImage.src = thumb.src;
            
            // 更新活跃状态
            thumbnails.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
        });
    });
}

// 数量选择器功能
function initQuantitySelector() {
    const minusBtn = document.querySelector('.quantity-btn.minus');
    const plusBtn = document.querySelector('.quantity-btn.plus');
    const quantityInput = document.querySelector('.quantity-input');
    
    if (!minusBtn || !plusBtn || !quantityInput) return;
    
    minusBtn.addEventListener('click', () => {
        let currentValue = parseInt(quantityInput.value);
        if (currentValue > 1) {
            quantityInput.value = currentValue - 1;
        }
    });
    
    plusBtn.addEventListener('click', () => {
        let currentValue = parseInt(quantityInput.value);
        if (currentValue < 99) {
            quantityInput.value = currentValue + 1;
        }
    });
    
    quantityInput.addEventListener('change', () => {
        let value = parseInt(quantityInput.value);
        if (value < 1) quantityInput.value = 1;
        if (value > 99) quantityInput.value = 99;
    });
}

// 选项按钮功能（颜色、版本选择）
function initOptionButtons() {
    const optionGroups = document.querySelectorAll('.color-options, .version-options');
    
    optionGroups.forEach(group => {
        const buttons = group.querySelectorAll('.option-btn');
        buttons.forEach(button => {
            button.addEventListener('click', () => {
                buttons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
            });
        });
    });
}

// 购买和加入购物车按钮功能
function initPurchaseButtons() {
    const buyBtn = document.querySelector('.buy-btn');
    const addCartBtn = document.querySelector('.add-cart-btn');
    const collectBtn = document.querySelector('.collect-btn');
    
    if (buyBtn) {
        buyBtn.addEventListener('click', () => {
            const quantity = document.querySelector('.quantity-input')?.value || 1;
            alert(`立即购买 ${quantity} 件商品`);
        });
    }
    
    if (addCartBtn) {
        addCartBtn.addEventListener('click', () => {
            const quantity = document.querySelector('.quantity-input')?.value || 1;
            alert(`已加入购物车 ${quantity} 件商品`);
        });
    }
    
    if (collectBtn) {
        collectBtn.addEventListener('click', () => {
            collectBtn.innerHTML = '已收藏';
            collectBtn.style.backgroundColor = '#e1251b';
            collectBtn.style.color = 'white';
            collectBtn.style.borderColor = '#e1251b';
        });
    }
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', () => {
    initLogin();
    
    // 检查当前页面是否有轮播图元素，有则初始化轮播图
    if (document.querySelector('.carousel')) {
        initCarousel();
    }
    
    // 检查当前页面是否有商品详情元素，有则初始化商品详情
    if (document.querySelector('.detail-main')) {
        initDetailPage();
        initTabs();
        initImageThumbnails();
        initQuantitySelector();
        initOptionButtons();
        initPurchaseButtons();
    }
});
