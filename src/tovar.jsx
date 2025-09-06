import Tushon, { TushonBlack } from "./tushon.jsx";

const Tovar = () => {
  return (
    <section className="tovar">
      <div className="containers">
        <div>
          <div className="flex items-center justify-between">
            <h2 className="font-medium text-[42px] text-[#303030]">Акции</h2>
            <p className="font-normal text-[18px] text-[#46C578]">
              Смотреть все
            </p>
          </div>

          <div className="flex items-center justify-center lg:justify-between gap-[30px] flex-wrap ">
            <Tushon />
            <Tushon />
            <Tushon />
            <Tushon />
          </div>
        </div>
        <div className="!mt-[100px]">
          <div className="flex items-center justify-between">
            <h2 className="font-medium text-[42px] text-[#303030]">Акции</h2>
            <p className="font-normal text-[18px] text-[#46C578]">
              Смотреть все
            </p>
          </div>

          <div className="flex items-center justify-center lg:justify-between gap-[30px] flex-wrap ">
            <TushonBlack />
            <TushonBlack />
            <TushonBlack />
            <TushonBlack />
          </div>
        </div>
        <div className="!mt-[100px]">
          <div className="flex items-center justify-between">
            <h2 className="font-medium text-[42px] text-[#303030]">Акции</h2>
            <p className="font-normal text-[18px] text-[#46C578]">
              Смотреть все
            </p>
          </div>

          <div className="flex items-center justify-center lg:justify-between gap-[30px] flex-wrap ">
            <Tushon />
            <Tushon />
            <Tushon />
            <Tushon />
            <Tushon />
            <Tushon />
            <Tushon />
            <Tushon />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tovar;
