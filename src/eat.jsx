import osh from "./assets/img/osh.png";
import msms from "./assets/img/msms.png";
import precent from "./assets/img/precent.png";
import mealkit from "./assets/img/mealkit.png";

const Eat = () => {
  return (
    <section className="eat-section !mb-[80px] !mt-[20px]">
      <div className="containers flex flex-wrap xl:flex-nowrap items-center justify-center lg:justify-between gap-5">
        <div className="osh max-w-[380px] rounded-[12px] text-[#FFFFFF] w-[380px] !pl-[27px] !pb-[30px] !pr-[29px] !pt-[15px]">
          <img src={osh} alt="" />
          <strong className="font-bold text-[24px] ">Горячие блюда</strong>
          <p className="font-normal text-[18px] text-[#FFFFFFBF]">
            Вкуснейшие блюда из 4 ресторанов
          </p>
        </div>
        <div className="msms  rounded-[12px] text-[#FFFFFF] w-[250px] h-[260px] !pl-[27px] !pb-[30px] !pr-[29px] !pt-[15px]">
          <img src={msms} alt="" />
          <strong className="font-bold text-[24px] ">Новинки</strong>
          <p className="font-normal text-[18px] text-[#FFFFFFBF]">
            Новые позиции
          </p>
        </div>
        <div className="precent  rounded-[12px] text-[#FFFFFF] w-[250px] h-[260px] !pl-[27px] !pb-[30px] !pr-[29px] !pt-[15px]">
          <img src={precent} alt="" />
          <strong className="font-bold text-[24px] ">Акции</strong>
          <p className="font-normal text-[18px] text-[#FFFFFFBF]">
            Лучшие цены
          </p>
        </div>
        <div className="mealkitclr">
          <div className="mealkit  rounded-[12px] !pt-[174px] text-[#FFFFFF] w-[250px] h-[260px] !pl-[27px] !pb-[30px] !pr-[29px] !pt-[15px]">
            <strong className="font-bold text-[24px]">Комплекты</strong>
            <p className="font-normal text-[18px] text-[#FFFFFFBF]">
              Все в одном
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Eat;
