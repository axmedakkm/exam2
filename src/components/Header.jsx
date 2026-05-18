import face from "../assets/facebook (50) 1.png"
import insta from "../assets/instagram (42) 1.png"
import twiter from "../assets/Group (11).png"
import youtube from "../assets/youtube (25) 1.png"
import icn1 from "../assets/surface1.png"
import icn2 from "../assets/call (39) 1.png"
import icn3 from "../assets/Narko.Net.png"
import icn4 from "../assets/glasses 1.png"
import icn5 from "../assets/Vector (20).png"
export default function Header() {
    return (
        <>
            <div style={{ maxWidth: "1200px", margin: "auto" }} className="pt-4.5 flex items-start justify-between">
                <div className="flex items-center gap-5">
                    <img src={face} alt="" />
                    <img src={insta} alt="" />
                    <img src={twiter} alt="" />
                    <img src={youtube} alt="" />
                </div>
                <div className="flex items-start gap-8">
                    <div className="flex items-center gap-[14.39px]">
                        <img src={icn1} alt="" />
                        <p>Краснодарский край, г.Сочи, Северная, 6</p>
                    </div>
                    <div className="flex flex-col items-end gap-0.5">
                        <div className="flex items-center gap-2.75">
                            <div className="flex items-center gap-4.75">
                                <img src={icn2} alt="" />
                                <a className="text-[#4CAF50]" href="">+7 (862) 225-73-29</a>
                            </div>

                            <div>
                                <p>+800 (225)-73-29</p>
                            </div>
                        </div>
                        <a className="text-[#4CAF50]" href="">Звонок бесплатный и анонимный</a>
                    </div>
                </div>
            </div>

            <div style={{ maxWidth: "1200px", margin: "auto" }} className="">
                <div className="flex items-center justify-between h-21.5 rounded-2xl pl-4 shadow-[0_8px_24px_rgba(0,0,0,0.08)] my-14.25">
                    <img src={icn3} alt="" />
                    <select name="" id="" className="border-none w-27.5">
                        <option value="">Алкоголизм</option>
                        <option value="">Наркомания</option>
                        <option value="">Другие зависимости</option>
                        <option value="">Клиника</option>
                        <option value="">Статьи</option>
                        <option value="">Контакты</option>
                    </select>
                    <select name="" id="" className="border-none w-28">
                        <option value="">Наркомания</option>
                        <option value="">Алкоголизм</option>
                        <option value="">Другие зависимости</option>
                        <option value="">Клиника</option>
                        <option value="">Статьи</option>
                        <option value="">Контакты</option>
                    </select>
                    <select name="" id="" className="border-none">
                        <option value="">Другие зависимости</option>
                        <option value="">Алкоголизм</option>
                        <option value="">Наркомания</option>
                        <option value="">Клиника</option>
                        <option value="">Статьи</option>
                        <option value="">Контакты</option>
                    </select>
                    <select name="" id="" className="border-none w-22">
                        <option value="">Клиника</option>
                        <option value="">Алкоголизм</option>
                        <option value="">Наркомания</option>
                        <option value="">Другие зависимости</option>
                        <option value="">Статьи</option>
                        <option value="">Контакты</option>
                    </select>
                    <select name="" id="" className="border-none w-18">
                        <option value="">Статьи</option>
                        <option value="">Алкоголизм</option>
                        <option value="">Наркомания</option>
                        <option value="">Другие зависимости</option>
                        <option value="">Клиника</option>
                        <option value="">Контакты</option>
                    </select>
                    <select name="" id="" className="border-none w-23">
                        <option value="">Контакты</option>
                        <option value="">Алкоголизм</option>
                        <option value="">Наркомания</option>
                        <option value="">Другие зависимости</option>
                        <option value="">Клиника</option>
                        <option value="">Статьи</option>
                    </select>
                    <button className="w-31 bg-[#4CAF50] text-white flex flex-col items-center py-2.5 rounded-[0_20px_20px_0]">
                        <img src={icn4} alt="" />
                        <p>Версия для слабовидящих</p>
                    </button>
                </div>
            </div>
        </>
    )
}