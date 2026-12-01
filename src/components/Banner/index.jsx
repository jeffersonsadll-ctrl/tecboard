import './Banner.css'
import bannerImg from '../../assets/banner.png'


function Banner() {

  return (
    <section className="hero" aria-label="Apresentação Tecboard">
      <img
        src={bannerImg}
        className="banner"
        alt="Seu hub de eventos de tecnologia"
      />
    </section>
  );

}

export default Banner;