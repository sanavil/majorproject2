import { useState } from "react";
import axios from "axios";

function GalleryForm({ loadGallery }) {

    const [title, setTitle] = useState("");
    const [image, setImage] = useState(null);

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const formData = new FormData();

            formData.append("title", title);
            formData.append("image", image);

            const res = await axios.post(

                "http://localhost:5000/api/gallery/add",

                formData

            );

            alert(res.data.message);

            setTitle("");

            setImage(null);

            e.target.reset();

            loadGallery();

        }

        catch (error) {

            console.log(error);

            alert("Upload Failed");

        }

    };

    return (

        <div className="dashboard-card">

            <h2>Upload Gallery Image</h2>

            <form onSubmit={handleSubmit}>

                <input

                    type="text"

                    placeholder="Image Title"

                    value={title}

                    onChange={(e)=>setTitle(e.target.value)}

                    required

                />

                <input

                    type="file"

                    onChange={(e)=>setImage(e.target.files[0])}

                    required

                />

                <button type="submit">

                    Upload Image

                </button>

            </form>

        </div>

    );

}

export default GalleryForm;