
    const slide = [

      {
        id: 1,
        image: "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg"
      },

      {
        id: 2,
        image: "https://images.pexels.com/photos/210186/pexels-photo-210186.jpeg"
      },

      {
        id: 3,
        image: "https://images.pexels.com/photos/34950/pexels-photo.jpg"
      }

    ];

    let index = 0;

    const box = document.getElementById("box");

    function showSlide(){

      box.innerHTML = "";

      const img = document.createElement("img");

      img.src = slide[index].image;

      box.appendChild(img);
    }

    function nextSlide(){

      index = (index + 1) % slide.length;

      showSlide();
    }

    function prevSlide(){

      index = (index - 1 + slide.length) % slide.length;

      showSlide();
    }

    setInterval(nextSlide, 3000);

    showSlide();