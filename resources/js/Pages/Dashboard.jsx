import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head } from "@inertiajs/react";
import { useEffect, useState } from "react";
import { Inertia } from "@inertiajs/inertia";
import NewsLists from "@/Components/Homepage/NewsLists";

export default function Dashboard(props) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");

    const handleSubmit = () => {
        const data = {
            title,
            description,
            category,
        };
        Inertia.post("/news", data, {
            onSuccess: () => {
                setTitle("");
                setDescription("");
                setCategory("");
            },
        });
    };

    useEffect(() => {
        if (!props.myNews) {
            Inertia.get("/news");
        }
        return;
    }, []);

    return (
        <AuthenticatedLayout
            auth={props.auth}
            errors={props.errors}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Berita Saya
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="p-6 bg-white border-b border-gray-200">
                        <input
                            type="text"
                            placeholder="Judul"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="m-2 w-full rounded-md border-gray-300"
                        />
                        <input
                            type="text"
                            placeholder="Deskripsi"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="m-2 w-full rounded-md border-gray-300"
                        />
                        <input
                            type="text"
                            placeholder="Kategori"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="m-2 w-full rounded-md border-gray-300"
                        />
                        <button
                            onClick={() => handleSubmit()}
                            className="bg-[#4024c4] hover:bg-[#3c24bc] px-3 py-2 m-2 rounded-md text-white text-sm"
                        >
                            SUBMIT
                        </button>
                    </div>
                </div>
                <div className="flex justify-center p-4 flex-col items-center">
                    <NewsLists news={props.myNews} fromPage="dashboard" />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
