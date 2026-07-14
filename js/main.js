/**
 * 하스카프 베리 농장 글로벌 설정
 * 추후 쇼핑몰 링크(스마트스토어 등) 오픈 시 아래 URL만 변경하면 모든 버튼에 일괄 적용됩니다.
 */
const GLOBAL_CONFIG = {
    // 현재: 카카오톡 오픈채팅 주소 / 변경: 스마트스토어 주소 등
    buyLinkUrl: "https://open.kakao.com/o/sIShRYDi", 
    // 모바일 전화번호 (숫자만)
    phoneNumber: "01033827773"
};

document.addEventListener('DOMContentLoaded', () => {
    // 1. 전역 링크 일괄 적용
    applyGlobalLinks();

    // 2. FAQ 아코디언 로직
    initFAQAccordion();
});

function applyGlobalLinks() {
    // 카카오톡/구매 아웃링크 일괄 교체
    const kakaoBtns = document.querySelectorAll('.cta-kakao');
    kakaoBtns.forEach(btn => {
        btn.href = GLOBAL_CONFIG.buyLinkUrl;
        btn.target = "_blank"; // 새 창 열기
        btn.rel = "noopener noreferrer"; // 보안 최적화
    });

    // 전화번호 링크 일괄 교체
    const phoneBtns = document.querySelectorAll('.cta-phone');
    phoneBtns.forEach(btn => {
        btn.href = `tel:${GLOBAL_CONFIG.phoneNumber}`;
    });
}

function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        
        questionBtn.addEventListener('click', () => {
            // 다른 아코디언 닫기 (선택적)
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });

            // 현재 아코디언 토글
            item.classList.toggle('active');
        });
    });
}
