const Footertop = () => {
  return (
    <div className="containers !my-[62px] flex flex-col sm:flex-row justify-between">
      <nav className="flex flex-wrap items center gap-[45px]">
        <p className="font-normal text-[22px] text-[#303030]">О компании</p>
        <p className="font-normal text-[22px] text-[#303030]">Вопрос-Ответ</p>
        <p className="font-normal text-[22px] text-[#303030]">Новости</p>
        <p className="font-normal text-[22px] text-[#303030]">Контакты</p>
        <p className="font-normal text-[22px] text-[#303030]">
          Пополнение баланса
        </p>
      </nav>
      <div>
        <p className="font-normal text-[14px] text-[#A7AED2]">
          Бесплатно по Казахстану
        </p>
        <br />
        <strong className="font-semibold text-[22px] text-[#303030]">
          8 800 080 50 11
        </strong>
        <br />
        <strong className="font-semibold text-[22px] text-[#303030]">
          8 800 080 50 11
        </strong>
      </div>
    </div>
  );
};

export default Footertop;
