import "./Testimonials.css";

function Testimonials() {
  const reviews = [
    {
      name: "محمد أحمد",
      job: "صاحب فيلا",
      text: "التنفيذ كان ممتاز والخامات عالية الجودة، وأنصح بالتعامل معهم.",
    },
    {
      name: "أحمد علي",
      job: "مهندس معماري",
      text: "أفضل شركة تعاملت معها، التزام بالمواعيد وجودة في التنفيذ.",
    },
    {
      name: "محمود حسن",
      job: "رجل أعمال",
      text: "تشطيبات راقية وأسعار مناسبة وخدمة ممتازة.",
    },
  ];

  return (
    <section className="testimonials">
      <div className="section-title">
        <h2>آراء عملائنا</h2>
        <p>نفخر بثقة عملائنا في جميع أنحاء مصر.</p>
      </div>

      <div className="testimonial-container">
        {reviews.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <p className="text">"{item.text}"</p>

            <h3>{item.name}</h3>

            <span>{item.job}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;