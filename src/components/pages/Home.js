
const Home = (props) => {
    return (
        <div className="container home-container">
            <div className="col-12 mt-3">
                <h4>Welcome !</h4>
                <div className="title mt-1">
                    <h6>Project SQL(XAMPP),Express,React,Node.JS</h6>
                </div>
                <div>----------------</div>
                <div className="space mt-3">funny youtube:</div>
                <div className="embed-container mt-3">
                    <iframe
                        src="https://www.youtube.com/embed/lBkEYFmWPQI"
                        title="【クマ】室内練習場にも  学校で出没相次ぐ  文部科学省「対策マニュアル」通知へ"
                        frameborder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerpolicy="strict-origin-when-cross-origin"
                        allowfullscreen></iframe>

                </div>
                <div className="space"></div>
            </div>
        </div>
    );
};

export default Home;