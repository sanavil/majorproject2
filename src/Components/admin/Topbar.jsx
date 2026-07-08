import "./Topbar.css";

function Topbar() {

    const admin = JSON.parse(localStorage.getItem("user"));

    return (

        <div className="topbar">

            <div>

                <h2>Admin Dashboard</h2>

                <p>

                    Welcome,

                    <strong>

                        {" "}

                        {admin ? admin.firstName : "Admin"}

                    </strong>

                </p>

            </div>

            <button

                onClick={() => {

                    localStorage.clear();

                    window.location.href = "/login";

                }}

            >

                Logout

            </button>

        </div>

    );

}

export default Topbar;