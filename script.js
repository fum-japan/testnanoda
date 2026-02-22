document.addEventListener('DOMContentLoaded', () => {
    const profileImg = document.getElementById('profile-img');
    const greetBtn = document.getElementById('greet-btn');
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    const navbar = document.querySelector('.navbar');

    // 画像クリック時のエフェクト
    profileImg.addEventListener('click', () => {
        // 画像を少し縮ませてパッと戻るアニメーション
        profileImg.style.transform = 'scale(0.9)';
        setTimeout(() => {
            profileImg.style.transform = '';
            // 要素の周囲に豆を飛び散らせる
            createZundaParticle(profileImg.getBoundingClientRect(), 8);
        }, 150);
    });

    // 挨拶ボタンのクリックイベント
    greetBtn.addEventListener('click', () => {
        alert('こんにちはなのだ！ずんだもんのサイトへようこそなのだ！(o・∇・o)');

        // 大量の枝豆を上から降らせる
        for (let i = 0; i < 40; i++) {
            setTimeout(() => createZundaParticle(null, 1, true), i * 40);
        }
    });

    // アコーディオン（FAQ）の開閉処理
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const content = item.querySelector('.accordion-content');

            // 開いている他のアコーディオンを閉じる（任意）
            document.querySelectorAll('.accordion-item').forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.accordion-content').style.maxHeight = null;
                }
            });

            // クリックしたアコーディオンの開閉をトグル
            item.classList.toggle('active');

            if (item.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = null;
            }
        });
    });

    // スクロール時にナビゲーションバーの影をコントロール
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
        }
    });

    // 豆のパーティクル生成関数
    // rect: 要素の座標情報（クリックエフェクト用）
    // count: 一度に生成する数
    // fixedTop: 画面上部から降らせるフラグ
    function createZundaParticle(rect = null, count = 1, fixedTop = false) {
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');

            // 絵文字をいくつかランダムに
            const emojis = ['🟢', '🌱', '✨'];
            particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            particle.style.position = 'fixed';

            if (fixedTop) {
                // 上から降ってくる場合
                particle.style.left = Math.random() * 100 + 'vw';
                particle.style.top = '-50px';
                particle.style.transition = 'top 2.5s ease-in, opacity 2.5s ease-out, transform 2.5s linear';
            } else if (rect) {
                // 要素周辺から飛び散る場合
                const x = rect.left + rect.width / 2;
                const y = rect.top + rect.height / 2;
                particle.style.left = x + 'px';
                particle.style.top = y + 'px';

                const angle = Math.random() * Math.PI * 2;
                const distance = Math.random() * 120 + 50;
                const tx = Math.cos(angle) * distance;
                const ty = Math.sin(angle) * distance - 50; // 少し上向きに

                particle.style.transition = 'transform 0.8s cubic-bezier(0.1, 0.8, 0.3, 1), opacity 0.8s ease-out';

                // 次のフレームでアニメーション開始
                requestAnimationFrame(() => {
                    particle.style.transform = `translate(${tx}px, ${ty}px) rotate(${Math.random() * 360}deg) scale(1.5)`;
                    particle.style.opacity = '0';
                });
            }

            particle.style.fontSize = (Math.random() * 20 + 10) + 'px';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '9999';

            document.body.appendChild(particle);

            if (fixedTop) {
                // 少し遅延してから落下アニメーション
                setTimeout(() => {
                    particle.style.top = '100vh';
                    particle.style.opacity = '0';
                    particle.style.transform = `rotate(${Math.random() * 720}deg)`;
                }, 50);
            }

            // アニメーション終了後に要素を削除
            const removeTime = fixedTop ? 2600 : 900;
            setTimeout(() => {
                particle.remove();
            }, removeTime);
        }
    }
});
