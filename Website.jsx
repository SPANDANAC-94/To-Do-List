import React from 'react'
import { BiWorld } from "react-icons/bi";
import { FaSearch } from "react-icons/fa";
import { FaRoad } from "react-icons/fa";
import { BsCalendar4Event } from "react-icons/bs";
import { MdTrain } from "react-icons/md";
import { IoBusSharp } from "react-icons/io5";
import { GiCommercialAirplane } from "react-icons/gi";

function Website() {
    const items = [
        { label: 'Highways', Icon: FaRoad },
        { label: 'Flights', Icon: GiCommercialAirplane },
        { label: 'Trains', Icon: MdTrain },
        { label: 'Bus Travel', Icon: IoBusSharp },
        { label: 'Event', Icon: BsCalendar4Event }


    ]
    let cards = [
        {
            "img": "https://cdn.britannica.com/74/114874-050-6E04C88C/North-Face-Mount-Everest-Tibet-Autonomous-Region.jpg",
            "place": "Kashmir"

        },
        {
            "img": "https://www.munnar.holiday/munnartourism/wp-content/uploads/2024/11/what-is-munnar-famous-for.jpg",
            "place": "Munnar"

        },
        {
            "img": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyyBehZZQPkmzxin7H25AEfXq_vHs_AdtuVA&s",
            "place": "Ladak"
        },
        {
            "img": "https://ayuryogpeeth.com/blog/wp-content/uploads/2024/03/1080p-ayodhya-ram-mandir-hd-wallpaper.png",
            "place": "Ayodhya"
        },
        {
            "img": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCD5-YGG6ou74o9ukqItP4tSXzoJNazFDXtg&s",
            "place": "kedarnath"
        },
        {
            "img": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL5IyrP38s-DymMcpwuORTMuzjRVTS04pi7w&s",
            "place": "Bhadrinath"
        },
        {
            "img": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkOoWCwxgxj-WJ6ziKROC7Ap4FMlfHxHrGdQ&s",
            "place": "Abbey falls"
        },
        {
            "img": "https://images.travelandleisureasia.com/wp-content/uploads/sites/2/2024/05/27174633/Coorg-Itinerary-1600x900.jpg",
            "place": "Coorg"
        },
        {
            "img": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9F8wAEmhJ8PmINXcV1BTv_sokseHC51cMQA&s",
            "place": "Jog falls"
        }


    ]
    return (
        <div className='min-h-screen w-screen bg-[url(https://images.unsplash.com/photo-1530273883449-aae8b023c196?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Ymx1ZSUyMG1vdW50YWlufGVufDB8fDB8fHww)] bg-no-repeat bg-bg-cover '>
            <nav className="fixed top-0 left-0 w-screen bg-white shadow-md z-50">
                <div className="flex items-center h-16 w-full max-w-screen-xl mx-auto px-4">
                    <BiWorld size={30} className="mr-2" />
                    <span className="text-2xl font-bold mr-60">TRIPTOP</span>
                    <div className="flex items-center ml-8">
                        <FaSearch size={20} className="text-gray-700 mr-2" />
                        <input
                            type="search"
                            placeholder="Search..."
                            className="px-2 py-1 border rounded-lg focus:outline-none"
                        />
                    </div>
                    <ul className="flex gap-x-6 text-lg ml-8">
                        <li>Deals</li>
                        <li>Support</li>
                        <li>Partnership</li>
                        <li>Bookings</li>
                    </ul>
                    <div className="ml-auto flex gap-x-4">
                        <button className="bg-black text-white px-4 py-2 rounded hover:bg-white-100">LOGIN</button>
                        <button className="bg-black text-white px-4 py-2 rounded hover:bg-white-100">REGISTER</button>
                    </div>
                </div>
            </nav>
            <div className="fixed top-16 left-0 w-full bg-transparent z-40">
                <div className="flex justify-center w-full">
                    <div className="flex gap-x-2 md:gap-x-4 py-2 mr-[860px]">
                        {items.map(({ label, Icon }) => (
                            <button
                                className="flex items-center px-3 py-2 bg-black text-white rounded-lg hover:bg-blue-50 hover:text-blue-400"
                            >
                                {Icon && <Icon size={20} className="mr-1" />}
                                {label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
            <main className="pt-16 p-4 ">
                <div className="flex flex-wrap gap-6 p-12 justify-around w-full">
                    {cards.map((ele) => (
                        <div className="w-1/2 md:w-1/3 lg:w-1/4 bg-white rounded-lg shadow overflow-hidden hover:scale-110 transform transition">
                            <div className="aspect-video flex items-center justify-center">
                                <img
                                    className="object-cover w-full h-[400px] border-3 border-b-black"
                                    src={ele.img}
                                    alt={ele.name}
                                />
                            </div>
                            <div className="p-2 text-center border-2 border-b-black">
                                <p className="text-sm text-black-600">{ele.place}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
            <div >
               <img src="https://static.vecteezy.com/system/resources/previews/021/902/575/non_2x/world-travel-illustration-tour-and-travel-graphic-design-for-banners-and-flyer-vector.jpg"></img>
                </div>      
        </div>
    )
}

export default Website