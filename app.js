let API_KEY = "a34ebcd040074dd6aed397eb347a7210";

function getNews() {
  let search = document.getElementById("searchInput").value;
  let load = document.getElementById("loader");
  let container = document.getElementById("newsContainer");

  if (search === "") {
    alert("Please enter something to search");
    return;
  }

  load.style.display = "block";
  container.innerHTML = "";

  fetch(`https://newsapi.org/v2/everything?q=${search}&sortBy=publishedAt&apiKey=${API_KEY}`)
    .then(response => response.json())
    .then(data => {
      load.style.display = "none";

      if (data.totalResults === 0) {
        alert("No News Found!");
        return;
      }

      data.articles.forEach(article => {
        container.innerHTML += `
          <div class="news-card">
            <img src="${article.urlToImage || ''}" alt="Image not available">
            <h3>${article.title || 'Title not available'}</h3>
            <p>${article.description || 'Description not available'}</p>
            <p><strong>Author:</strong> ${article.author || 'Unknown'}</p>
            <p><strong>Source:</strong> ${article.source?.name || 'Unknown Source'}</p>
            <p><strong>Date:</strong> ${article.publishedAt ? new Date(article.publishedAt).toDateString() : 'Date not available'}</p>
            <a href="${article.url}" target="_blank">Read Full Article</a>
          </div>
        `;
      });
    })
    .catch(error => {
      load.style.display = "none";
      console.log(error);
    });
}
