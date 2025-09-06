const Cart = () => {
  return (
    <div className="containers">
      <div className="flex flex-col lg:flex-row gap-10 p-6 max-w-6xl mx-auto">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-medium">Корзина</h2>
            <button className="text-gray-400 hover:text-red-500">
              Очистить корзину
            </button>
          </div>

          <div className="flex items-center justify-between border-b py-4">
            <div className="flex items-center gap-4">
              <img src="/images/mnm.png" alt="M&M's" className="w-16" />
              <div>
                <p className="font-medium">
                  M&amp;M’s шоколадные конфеты 130гр
                </p>
                <p className="text-gray-400 text-sm">Осталось: 2 шт.</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center border rounded-lg">
                <button className="px-3 py-1 text-lg">−</button>
                <span className="px-4">2</span>
                <button className="px-3 py-1 text-lg">+</button>
              </div>
              <p className="w-20 text-right font-medium">820 тг.</p>
              <button className="text-gray-400 hover:text-red-500 text-xl">
                ×
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between border-b py-4">
            <div className="flex items-center gap-4">
              <img src="/images/mnm.png" alt="M&M's" className="w-16" />
              <div>
                <p className="font-medium">
                  M&amp;M’s шоколадные конфеты 130гр
                </p>
                <p className="text-gray-400 text-sm">Осталось: 2 шт.</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center border rounded-lg">
                <button className="px-3 py-1 text-lg">−</button>
                <span className="px-4">1</span>
                <button className="px-3 py-1 text-lg">+</button>
              </div>
              <p className="w-20 text-right font-medium">410 тг.</p>
              <button className="text-gray-400 hover:text-red-500 text-xl">
                ×
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between border-b py-4">
            <div className="flex items-center gap-4">
              <img src="/images/mnm.png" alt="M&M's" className="w-16" />
              <div>
                <p className="font-medium">
                  M&amp;M’s шоколадные конфеты 130гр
                </p>
                <p className="text-gray-400 text-sm">Осталось: 2 шт.</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center border rounded-lg">
                <button className="px-3 py-1 text-lg">−</button>
                <span className="px-4">1</span>
                <button className="px-3 py-1 text-lg">+</button>
              </div>
              <p className="w-20 text-right font-medium">410 тг.</p>
              <button className="text-gray-400 hover:text-red-500 text-xl">
                ×
              </button>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-80 border rounded-lg p-6 h-fit">
          <button className="w-full bg-green-500 text-white py-3 rounded-lg mb-4">
            Оформить заказ
          </button>
          <button className="w-full border border-green-500 text-green-500 py-3 rounded-lg mb-6">
            Использовать промокод
          </button>

          <div className="space-y-2 text-sm">
            <p className="flex justify-between">
              <span>Количество единиц:</span>
              <span>12</span>
            </p>
            <p className="flex justify-between">
              <span>Итоговый вес:</span>
              <span>2 239 г</span>
            </p>
            <p className="flex justify-between">
              <span>Тип заказа:</span>
              <span>бандероль</span>
            </p>
            <p className="flex justify-between">
              <span>Сумма заказа:</span>
              <span>34 000 тг.</span>
            </p>
            <p className="flex justify-between text-red-500">
              <span>Промокод:</span>
              <span>-3 000 тг.</span>
            </p>
            <p className="flex justify-between">
              <span>Стоимость доставки:</span>
              <span>1 500 тг.</span>
            </p>
          </div>

          <div className="flex justify-between text-lg font-medium mt-4">
            <span>Итого:</span>
            <span>32 500 тг.</span>
          </div>

          <p className="text-xs text-gray-400 mt-2">
            Минимальная сумма заказа: 4 000 тг.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cart;
