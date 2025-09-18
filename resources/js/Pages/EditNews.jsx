import Navbar from "@/Components/Navbar";
import { Head } from "@inertiajs/react";
import { useState } from "react";
import { Inertia } from "@inertiajs/inertia";

const EditNews = (props) => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");

    const handleSubmit = () => {
        const data = {
            id: props.myNews.id,
            title,
            description,
            category,
        };
        Inertia.post("/news/update", data, {
            onSuccess: () => {
                setTitle("");
                setDescription("");
                setCategory("");
            },
        });
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <Head title={props.title} />
            <Navbar user={props.auth.user} />
            <div className="shadow-md m-2 w-full lg:w-96 bg-slate-50 rounded-md flex flex-col">
                <div className="p-4 text-2xl">EDIT BERITA</div>
                <div className="p-4 flex-col flex flex-1 gap-3">
                    <input
                        type="text"
                        placeholder="Judul"
                        defaultValue={props.myNews.title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="m-2 w-full rounded-md border-gray-300"
                    />
                    <input
                        type="text"
                        placeholder="Deskripsi"
                        defaultValue={props.myNews.description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="m-2 w-full rounded-md border-gray-300"
                    />
                    <input
                        type="text"
                        placeholder="Kategori"
                        defaultValue={props.myNews.category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="m-2 w-full rounded-md border-gray-300"
                    />
                    <button
                        onClick={() => handleSubmit()}
                        className="bg-[#4024c4] hover:bg-[#3c24bc] px-3 py-2 m-2 rounded-md text-white text-sm"
                    >
                        UPDATE
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditNews;
