import site_logo from "./assets/img/site-logo.svg";
const Header = () => {
  return (
    <header className="!pt-[20px] !pb-[30px] border-b-[1px] border-[#F0F0F0]">
      <div className="containers flex items-center justify-between">
        <div className="flex items-center gap-[50px]">
          <a href="">
            <img src={site_logo} alt="" />
          </a>
          <div  className="hidden sm:block">
            <p className="font-normal text-[14px] text-[#A7AED2]">
              Бесплатный звонок
            </p>
            <strong className="font-medium text-[#303030] text-[18px]">
              8 800 080 5011
            </strong>
          </div>
        </div>
        <input
          className="w-[380px] hidden lg:flex bg-[#F4F5FA] !p-[14px] placeholder:!px-[30%] rounded-[31px] outline-none"
          type="search"
          placeholder="🔎 Поиск товаров"
        />
        <div className="flex items-center justify-between gap-[50px]">
          <div className="hidden sm:block">
            <strong className="flex items-center justify-between gap-[5px] font-normal text-[16px] text-[#46C578]">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12.1046 11.2549L11.3133 12.0375C10.7301 12.6099 9.9733 13.3459 9.04274 14.2456C8.46124 14.8078 7.53869 14.8077 6.95728 14.2454L4.62989 11.9815C4.33738 11.6943 4.09253 11.4521 3.8953 11.2549C1.62836 8.98792 1.62836 5.31248 3.8953 3.04554C6.16224 0.778602 9.83768 0.778602 12.1046 3.04554C14.3716 5.31248 14.3716 8.98792 12.1046 11.2549ZM9.66676 7.33333C9.66676 6.41279 8.92051 5.66653 7.99996 5.66653C7.07941 5.66653 6.33316 6.41279 6.33316 7.33333C6.33316 8.25388 7.07941 9.00013 7.99996 9.00013C8.92051 9.00013 9.66676 8.25388 9.66676 7.33333Z"
                  fill="#46C578"
                />
              </svg>
              <span>ЕЦ-166/4</span>
            </strong>
            <p className="font-normal text-[12px] text-[#A7AED2] text-end">
              Нур-Султан
            </p>
          </div>
          <button className="font-normal text-[16px] hover:bg-[#46C578] hover:border-[#46C578] hover:text-[#ffffff] text-[#000000] !px-[20px] !py-[8px] border-[1px] boder-[#C0C2CB] rounded-[21px]">
            Войти
          </button>
        </div>
      </div>
      <div className="containers">
        <input
          className="lg:hidden w-[100%] !my-[30px] bg-[#F4F5FA] !p-[14px] placeholder:!px-[30%] rounded-[31px] outline-none"
          type="search"
          placeholder="🔎 Поиск товаров"
        />
      </div>
    </header>
  );
};

export default Header;
