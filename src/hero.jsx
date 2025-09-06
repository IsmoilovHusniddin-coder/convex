import hero_img from "./assets/img/hero-img2.jpg";

const Hero = () => {
  return (
    <section className="hero !mb-[100px]">
      <div className="containers max-w-[1180px] overflow-hidden mx-[auto] flex items-center">
        <div className="!max-w-[380px] bg-[#46C578]  rounded-l-[14px] !pt-[50px] !pl-[32px] !pb-[68px] !pr-[8px]">
          <h1 className="font-bold text-[32px] text-[#FFFFFF]">
            Всегда свежие молочные продукты
          </h1>
          <p className="font-normal text-[18px] text-[#FFFFFFBF] !pt-[20px] !pb-[125px]">
            Только качественные товары, за которыми мы всегда следим
          </p>
          <button className="!py-[16px] border-[1.5px] border-[#FFFFFF] rounded-[10px] !px-[40px] font-normal text-[18px] text-[#FFFFFF]">
            Подробнее
          </button>
        </div>
        <img className="max-w-[800px] h-[100%] rounded-r-[14px]" src={hero_img} alt="" />
      </div>
    </section>
  );
};

export default Hero;
