import { useState } from "react";
import "./Gallery.css";

import work1 from "../../assets/images/work1.jpg";
import work2 from "../../assets/images/work2.jpg";
import work3 from "../../assets/images/work3.jpg";
import work4 from "../../assets/images/work4.jpg";
import work5 from "../../assets/images/work5.jpg";
import work6 from "../../assets/images/work6.jpg";
import work7 from "../../assets/images/work7.jpg";
import work8 from "../../assets/images/work8.jpg";
import work9 from "../../assets/images/work9.jpg";
import work10 from "../../assets/images/work10.jpg";

function Gallery() {

  const [selectedImage, setSelectedImage] = useState(null);

  const projects = [
    {
      image: work1,
      title: "واجهات ألوميتال",
      category: "واجهات"
    },
    {
      image: work2,
      title: "شبابيك حديثة",
      category: "شبابيك"
    },
    {
      image: work3,
      title: "أبواب ألوميتال",
      category: "أبواب"
    },
    {
      image: work4,
      title: "مطبخ ألوميتال",
      category: "مطابخ"
    },
    {
      image: work5,
      title: "واجهة زجاجية",
      category: "سيكوريت"
    },
    {
      image: work6,
      title: "واجهة شركة",
      category: "واجهات"
    },
    {
      image: work7,
      title: "باب جرار",
      category: "أبواب"
    },
    {
      image: work8,
      title: "واجهة محل",
      category: "محلات"
    },
    {
      image: work9,
      title: "شباك ألوميتال",
      category: "شبابيك"
    },
    {
      image: work10,
      title: "تشطيب فاخر",
      category: "تشطيبات"
    }
  ];

  return (
    <section className="gallery" id="gallery">

      <div className="section-title">
        <span>أعمالنا</span>
        <h2>أحدث المشاريع التي قمنا بتنفيذها</h2>
      </div>

      <div className="gallery-grid">

        {projects.map((item, index) => (

          <div
            className="gallery-card"
            key={index}
            onClick={() => setSelectedImage(item.image)}
          >

            <img src={item.image} alt={item.title} />

            <div className="gallery-overlay">


              <span>{item.category}</span>

              <h3>{item.title}</h3>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage(item.image);
                }}
              >
                عرض الصورة
              </button>

            </div>

          </div>

        ))}

      </div>

      {selectedImage && (
        <div
          className="lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Project"
            className="lightbox-image"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

    </section>
  );
}

export default Gallery;