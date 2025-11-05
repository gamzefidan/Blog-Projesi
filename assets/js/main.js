// Sayfa yüklendiğinde çalışacak
document.addEventListener("DOMContentLoaded", function() {
    
    // Blog yazısının bulunduğu article'i seç
    const article = document.querySelector("article");

    // Eğer article varsa devam et
    if (article) {

        // Like butonu oluştur
        const likeBtn = document.createElement("button");
        likeBtn.textContent = "Like";
        likeBtn.classList.add("like-btn");

        // Dislike butonu oluştur
        const dislikeBtn = document.createElement("button");
        dislikeBtn.textContent = "Dislike";
        dislikeBtn.classList.add("dislike-btn");

        // Butonları article altına ekle
        article.appendChild(likeBtn);
        article.appendChild(dislikeBtn);
        
            likeBtn.addEventListener("click", function() {
            likeBtn.style.display = "none";
            dislikeBtn.style.display = "none";
        });

        dislikeBtn.addEventListener("click", function() {
            likeBtn.style.display = "none";
            dislikeBtn.style.display = "none";
        });
    }
});