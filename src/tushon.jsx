import tushonka from "./assets/img/tushonka.png";

const Tushon = () => {
  return (
    <div className="w-[250px] mt-[40px]">
      <img src={tushonka} alt="" />
      <strong className="font-medium text-[18px] text-[#000000]">
        Конина тушеная Улан, есть возможность в 2 строки
      </strong>
      <p className="font-normal !mt-[10px] !mb-[5px] text-[15px] text-[#46C578]">
        В наличии: 11 шт.
      </p>
      <p className="font-normal !mb-[52px] text-[15px] text-[#303030]">
        Вес: 130гр
      </p>
      <div className="flex items-center gap-[11px]">
        <div>
          <del className="font-normal text-[18px] text-[#D6D5D5]">
            28 030 тг.
          </del>
          <br />
          <strong className="font-medium text-[#FF3D3D] text-[24px]">
            24 320 тг.
          </strong>
        </div>
        <button className="btn">В корзину</button>
      </div>
    </div>
  );
};
export default Tushon;

const TushonBlack = () => {
  return (
    <div className="w-[250px] mt-[40px]">
      <img src={tushonka} alt="" />
      <strong className="font-medium text-[18px] text-[#000000]">
        Конина тушеная Улан, есть возможность в 2 строки
      </strong>
      <p className="font-normal !mt-[10px] !mb-[5px] text-[15px] text-[#46C578]">
        В наличии: 11 шт.
      </p>
      <p className="font-normal !mb-[52px] text-[15px] text-[#303030]">
        Вес: 130гр
      </p>
      <div className="flex items-center gap-[11px]">
        <strong className="font-medium text-[#303030] text-[24px]">
          24 320 тг.
        </strong>
        <button className="btn">В корзину</button>
      </div>
    </div>
  );
};

export { TushonBlack };
