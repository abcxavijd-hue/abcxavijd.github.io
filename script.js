document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        if (!name || !email || !message) {
            alert('请填写所有字段');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('请输入有效的邮箱地址');
            return;
        }
        
        console.log('表单数据:', { name, email, message });
        alert(`感谢 ${name} 的留言！我会尽快回复你的邮件。`);
        this.reset();
    });
}

document.querySelectorAll('.project-link').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const projectTitle = this.parentElement.querySelector('.project-title').textContent;
        alert(`项目: ${projectTitle}\n\n这是一个演示项目。点击查看详情！`);
    });
});

window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

document.querySelectorAll('.social-icon').forEach(icon => {
    icon.addEventListener('click', function (e) {
        e.preventDefault();
        const platform = this.getAttribute('title');
        alert(`跳转到 ${platform} (这是演示链接)`);
    });
});

console.log('个人网站已加载');
