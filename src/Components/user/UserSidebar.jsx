import "./UserSidebar.css";

function UserSidebar({ activeMenu, setActiveMenu }) {

    const menus = [
        "Dashboard",
        "Events",
        "Notices",
        "Gallery",
        
    ];

    return (

        <div className="sidebar">

            <div className="sidebar-logo">

    <h2>Student</h2>

    <p>Dashboard</p>

</div>

            <ul>

                {menus.map((menu) => (

                    <li
                        key={menu}
                        className={
                            activeMenu === menu
                                ? "active"
                                : ""
                        }
                        onClick={() => setActiveMenu(menu)}
                    >

                        {menu === "Dashboard" && "🏠 "}
                        {menu === "Events" && "🎉 "}
                        {menu === "Notices" && "📢 "}
                        {menu === "Gallery" && "🖼 "}
                        {menu === "Profile" && "👤 "}
                        {menu === "Logout" && "🚪 "}

                        {menu}

                    </li>

                ))}

            </ul>

        </div>

    );

}

export default UserSidebar;