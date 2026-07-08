import "./Gallery.css";
import axios from "axios";
import { useEffect, useState } from "react";

function Gallery() {

    const [images, setImages] = useState([]);

    useEffect(() => {

        loadGallery();

    }, []);

    const loadGallery = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/gallery"
            );

            setImages(res.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="gallery-section">

            <div className="gallery-header">

                <h1>College Gallery</h1>

                <div className="title-line"></div>

                <p>

                    Explore memorable moments and activities of MSITM Degree College.

                </p>

            </div>

            <div className="gallery-grid">

                {

                    images.length === 0 ?

                    (

                        <h2>No Images Available</h2>

                    )

                    :

                    images.map((item) => (

                        <div
                            className="gallery-card"
                            key={item._id}
                        >

                            <img
                                src={`http://localhost:5000/uploads/${item.image}`}
                                alt={item.title}
                            />

                            <div className="overlay">

                                <h2>{item.title}</h2>

                            </div>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default Gallery;