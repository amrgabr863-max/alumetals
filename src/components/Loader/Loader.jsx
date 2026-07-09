import "./Loader.css";

function Loader() {
  return (
    <div className="loader-container">

      <div className="loader-box">

        <h1>الهندسية للألوميتال</h1>

        <p>جاري تحميل الموقع...</p>

        <div className="loader">

          <span></span>
          <span></span>
          <span></span>

        </div>

      </div>

    </div>
  );
}

export default Loader;