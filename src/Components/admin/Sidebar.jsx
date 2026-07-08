import "./Sidebar.css";

function Sidebar({ activeMenu, setActiveMenu }) {

    const menus = [

        "Dashboard",

        "Pending Students",

        "Approved Students",

        "Events",

        "Notices",

        "Gallery",

       

        

    ];

    return (

        <div className="sidebar">

            <div className="sidebar-logo">

                <h2>MSITM</h2>

            </div>

            <ul>

                {

                    menus.map((menu) => (

                        <li

                            key={menu}

                            className={

                                activeMenu === menu

                                    ? "active"

                                    : ""

                            }

                            onClick={() => setActiveMenu(menu)}

                        >

                            {menu}

                        </li>

                    ))

                }

            </ul>

        </div>

    );

}

export default Sidebar;