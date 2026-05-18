import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#edf7f6] pt-12 pb-6 px-4 w-full flex flex-col items-center">
      <div className="bg-white rounded-[24px] max-w-6xl w-full p-6 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6 mb-12 border border-gray-50">
        <div className="flex items-center gap-3 flex-1 justify-center md:justify-start">
          <div className="w-10 h-10 bg-[#edf7f6] rounded-full flex items-center justify-center text-[#4caf50]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <span className="text-[#333333] text-sm font-medium text-center md:text-left">Краснодарский край, г.Сочи, Северная, 6</span>
        </div>
        <div className="hidden md:block w-[1px] h-10 bg-gray-200"></div>
        <div className="flex items-center gap-3 flex-1 justify-center">
          <div className="w-10 h-10 bg-[#edf7f6] rounded-full flex items-center justify-center text-[#4caf50]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <span className="text-[#333333] text-sm font-medium">narko.net@gmail.com</span>
        </div>
        <div className="hidden md:block w-[1px] h-10 bg-gray-200"></div>
        <div className="flex items-center gap-3 flex-1 justify-center md:justify-end">
          <div className="w-10 h-10 bg-[#edf7f6] rounded-full flex items-center justify-center text-[#4caf50]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <div className="flex flex-col text-sm font-medium text-[#333333]">
            <span>+7 (862) 225-73-29</span>
            <span className="text-gray-400 font-normal text-xs">+800 (225)-73-29</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 max-w-6xl w-full mb-12 px-4">
        <div className="flex flex-col gap-4">
          <h3 className="text-2xl font-bold text-[#333333]">
            Narko<span className="text-[#4caf50]">.Net</span>
          </h3>
          <p className="text-gray-400 text-xs leading-relaxed max-w-[220px]">
            Вывод из запоя и вывод из запоя на дому кодирование от алкоголизма кодирование по методу Довженко
          </p>
          <div className="flex gap-4 mt-2 text-gray-700">
            <a href="#" className="hover:text-[#4caf50] transition-colors">
              <svg className="w-5 h-5 fill-currentColor" viewBox="0 0 24 24"><path d="M9 8H7v3h2v9h3v-9h3l.5-3H12V6c0-.88.39-1 1-1h2V2h-3c-2.9 0-4 1.32-4 4v2z" /></svg>
            </a>
            <a href="#" className="hover:text-[#4caf50] transition-colors">
              <svg className="w-5 h-5 fill-none stroke-currentColor stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="#" className="hover:text-[#4caf50] transition-colors">
              <svg className="w-5 h-5 fill-currentColor" viewBox
                ="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" /></svg>
            </a>
            <a href="#" className="hover:text-[#4caf50] transition-colors">
              <svg className="w-5 h-5 fill-currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <h4 className="text-sm font-bold text-[#333333] tracking-wide mb-2 uppercase">Алкоголизм</h4>
          <ul className="flex flex-col gap-2 text-xs text-gray-400">
            <li><a href="#" className="hover:text-[#4caf50] transition-colors">Вывод из запоя</a></li>
            <li><a href="#" className="hover:text-[#4caf50] transition-colors">Вывод из запоя на дому</a></li>
            <li><a href="#" className="hover:text-[#4caf50] transition-colors">Кодирование от алкоголизма</a></li>
            <li><a href="#" className="hover:text-[#4caf50] transition-colors">Кодирование по методу Довженко</a></li>
            <li><a href="#" className="hover:text-[#4caf50] transition-colors">Кодирование препаратом «Торпедо»</a></li>
            <li><a href="#" className="hover:text-[#4caf50] transition-colors">Вшивание ампулы от алкоголизма</a></li>
            <li><a href="#" className="hover:text-[#4caf50] transition-colors">Лечение алкоголизма</a></li>
            <li><a href="#" className="hover:text-[#4caf50] transition-colors">Анонимная помощь наркоманам</a></li>
            <li><a href="#" className="hover:text-[#4caf50] transition-colors">Кодирование по методу Довженко</a></li>
          </ul>
        </div>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h4 className="text-sm font-bold text-[#333333] tracking-wide mb-2 uppercase">Наркомания</h4>
            <ul className="flex flex-col gap-2 text-xs text-gray-400">
              <li><a href="#" className="hover:text-[#4caf50] transition-colors">Помощь при наркомании</a></li>
              <li><a href="#" className="hover:text-[#4caf50] transition-colors">Виды</a></li>
              <li><a href="#" className="hover:text-[#4caf50] transition-colors">Лечение</a></li>
            </ul>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-sm font-bold text-[#333333] tracking-wide mb-1 uppercase">Другие зависимости</h4>
            <ul className="flex flex-col gap-2 text-xs text-gray-400">
              <li><a href="#" className="hover:text-[#4caf50] transition-colors">Созависимость</a></li>
              <li><a href="#" className="hover:text-[#4caf50] transition-colors">Игромания</a></li>
              <li><a href="#" className="hover:text-[#4caf50] transition-colors">Лечение лудомании</a></li>
              <li><a href="#" className="hover:text-[#4caf50] transition-colors">Лечение зависимостей гипнозом</a></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <h4 className="text-sm font-bold text-[#333333] tracking-wide mb-2 uppercase">Клиника</h4>
          <ul className="flex flex-col gap-2 text-xs text-gray-400">
            <li><a href="#" className="hover:text-[#4caf50] transition-colors">Врачи</a></li>
            <li><a href="#" className="hover:text-[#4caf50] transition-colors
            ">Палаты</a></li>
            <li><a href="#" className="hover:text-[#4caf50] transition-colors">Лицензии</a></li>
            <li><a href="#" className="hover:text-[#4caf50] transition-colors">Процедура приема в клинику</a></li>
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <div>
            <h4 className="text-sm font-bold text-[#333333] tracking-wide uppercase">
              <a href="#" className="hover:text-[#4caf50] transition-colors">Статьи</a>
            </h4>
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#333333] tracking-wide uppercase">
              <a href="#" className="hover:text-[#4caf50] transition-colors">Контакты</a>
            </h4>
          </div>
        </div>
      </div>
      <div className="max-w-6xl w-full border-t border-gray-200/60 pt-6 px-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <span>Narko.Net 2021 © Все права защищены</span>
        <a href="#" className="hover:text-[#4caf50] transition-colors underline decoration-gray-300 underline-offset-4">
          Политика конфиденциальности
        </a>
      </div>
    </footer>
  );
}
