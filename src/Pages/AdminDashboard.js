import "./AdminDashboard.css";
import axios from "axios";
import { useEffect, useState } from "react";

import Sidebar from "../Components/admin/Sidebar";
import Topbar from "../Components/admin/Topbar";

import PendingStudents from "../Components/admin/PendingStudents";
import ApprovedStudents from "../Components/admin/ApprovedStudents";

import EventForm from "../Components/admin/EventForm";
import EventTable from "../Components/admin/EventTable";

import NoticeForm from "../Components/admin/NoticeForm";
import NoticeTable from "../Components/admin/NoticeTable";

import GalleryForm from "../Components/admin/GalleryForm";
import GalleryTable from "../Components/admin/GalleryTable";
import ContactMessages from "../Components/admin/ContactMessages";


function AdminDashboard() {
    const [activeMenu, setActiveMenu] = useState("Dashboard");

    const [pendingStudents, setPendingStudents] = useState([]);
    const [approvedStudents, setApprovedStudents] = useState([]);

    const [events, setEvents] = useState([]);
    const [notices, setNotices] = useState([]);
    const [gallery, setGallery] = useState([]);
    const [contacts, setContacts] = useState([]);

    useEffect(() => {
        loadPendingStudents();
        loadApprovedStudents();
        loadEvents();
        loadNotices();
        loadGallery();
        loadContacts(); 
    }, []);

    // ==========================
    // Pending Students
    // ==========================

    const loadPendingStudents = async () => {
        try {
            const res = await axios.get(
                "http://localhost:5000/api/admin/pending"
            );

            setPendingStudents(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    // ==========================
    // Approved Students
    // ==========================

    const loadApprovedStudents = async () => {
        try {
            const res = await axios.get(
                "http://localhost:5000/api/admin/approved"
            );

            setApprovedStudents(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    // ==========================
    // Events
    // ==========================

    const loadEvents = async () => {
        try {
            const res = await axios.get(
                "http://localhost:5000/api/events"
            );

            setEvents(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    // ==========================
    // Notices
    // ==========================

    const loadNotices = async () => {
        try {
            const res = await axios.get(
                "http://localhost:5000/api/notices"
            );

            setNotices(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    // ==========================
    // Gallery
    // ==========================

    const loadGallery = async () => {
        try {
            const res = await axios.get(
                "http://localhost:5000/api/gallery"
            );

            setGallery(res.data);
        } catch (error) {
            console.log(error);
        }
    };
    // ==========================
// Contact Messages
// ==========================

const loadContacts = async () => {
    try {

        const res = await axios.get(
            "http://localhost:5000/api/contact"
        );

        setContacts(res.data);

    } catch (error) {

        console.log(error);

    }
};

    // ==========================
    // Approve Student
    // ==========================

    const approveStudent = async (id) => {
        try {
            const res = await axios.put(
                `http://localhost:5000/api/admin/approve/${id}`
            );

            alert(res.data.message);

            loadPendingStudents();
            loadApprovedStudents();
        } catch (error) {
            console.log(error);
        }
    };

    // ==========================
    // Reject Student
    // ==========================

    const rejectStudent = async (id) => {
        try {
            const res = await axios.put(
                `http://localhost:5000/api/admin/reject/${id}`
            );

            alert(res.data.message);

            loadPendingStudents();
            loadApprovedStudents();
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <>
            <Sidebar
                activeMenu={activeMenu}
                setActiveMenu={setActiveMenu}
            />

            <Topbar />

            <div className="admin-dashboard">

                {activeMenu === "Dashboard" && (
                    <>
                        <PendingStudents
                            pendingStudents={pendingStudents}
                            approveStudent={approveStudent}
                            rejectStudent={rejectStudent}
                        />

                        <ApprovedStudents
                            approvedStudents={approvedStudents}
                        />
                    </>
                )}

                {activeMenu === "Pending Students" && (
                    <PendingStudents
                        pendingStudents={pendingStudents}
                        approveStudent={approveStudent}
                        rejectStudent={rejectStudent}
                    />
                )}

                {activeMenu === "Approved Students" && (
                    <ApprovedStudents
                        approvedStudents={approvedStudents}
                    />
                )}

                {activeMenu === "Events" && (
                    <>
                        <EventForm
                            loadEvents={loadEvents}
                        />

                        <EventTable
                            events={events}
                            loadEvents={loadEvents}
                        />
                    </>
                )}

                {activeMenu === "Notices" && (
                    <>
                        <NoticeForm
                            loadNotices={loadNotices}
                        />

                        <NoticeTable
                            notices={notices}
                            loadNotices={loadNotices}
                        />
                    </>
                )}

                {activeMenu === "Gallery" && (
                    <>
                        <GalleryForm
                            loadGallery={loadGallery}
                        />

                        <GalleryTable
                            images={gallery}
                            loadGallery={loadGallery}
                        />
                    </>
                )}
                {activeMenu === "Contact Messages" && (
    <ContactMessages
        contacts={contacts}
    />
)}

            </div>
        </>
    );
}

export default AdminDashboard;